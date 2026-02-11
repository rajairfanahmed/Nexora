# Nexora - Code Documentation Guidelines

## 1. Overview

This document outlines the coding standards, documentation practices, and conventions for Nexora.

---

## 2. Code Style

### 2.1 TypeScript Configuration

```json
// tsconfig.json (shared settings)
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "forceConsistentCasingInFileNames": true,
    "esModuleInterop": true,
    "skipLibCheck": true
  }
}
```

### 2.2 ESLint Configuration

```javascript
// .eslintrc.js
module.exports = {
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'prettier',
  ],
  rules: {
    '@typescript-eslint/explicit-function-return-type': 'warn',
    '@typescript-eslint/no-explicit-any': 'warn',
    'react/prop-types': 'off',
    'react/react-in-jsx-scope': 'off',
  },
};
```

### 2.3 Prettier Configuration

```json
// .prettierrc
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false
}
```

---

## 3. Naming Conventions

### 3.1 Files & Folders

| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `Button.tsx`, `ContentCard.tsx` |
| Hooks | camelCase with `use` prefix | `useAuth.ts`, `useContent.ts` |
| Utilities | camelCase | `formatDate.ts`, `apiClient.ts` |
| Types | PascalCase | `User.types.ts`, `Content.types.ts` |
| Constants | camelCase or UPPER_SNAKE | `apiEndpoints.ts`, `ROLES.ts` |
| Test files | Same name + `.test` | `Button.test.tsx` |

### 3.2 Variables & Functions

```typescript
// Variables: camelCase
const userName = 'John';
const isLoading = true;
const contentItems = [];

// Constants: UPPER_SNAKE_CASE
const MAX_FILE_SIZE = 100 * 1024 * 1024;
const API_BASE_URL = 'https://api.nexora.app';

// Functions: camelCase, verb prefix
function getUser(id: string) {}
function validateEmail(email: string) {}
function handleSubmit(event: FormEvent) {}

// Boolean: is/has/can/should prefix
const isAuthenticated = true;
const hasPermission = false;
const canEdit = true;
```

### 3.3 Types & Interfaces

```typescript
// Types: PascalCase, descriptive
type ContentType = 'video' | 'article' | 'audio' | 'image' | 'code' | 'pdf';
type SubscriptionStatus = 'active' | 'canceled' | 'past_due';

// Interfaces: PascalCase, no 'I' prefix
interface User {
  id: string;
  email: string;
  name: string;
}

// DTOs: Suffix with Dto
interface CreateContentDto {
  title: string;
  type: ContentType;
}

// Response types: Suffix with Response
interface GetContentResponse {
  data: Content;
  meta: PaginationMeta;
}
```

---

## 4. Code Comments

### 4.1 JSDoc for Functions

```typescript
/**
 * Fetches paginated content for a creator.
 * 
 * @param creatorId - The unique identifier of the creator
 * @param options - Pagination and filter options
 * @returns Paginated list of content items
 * @throws {NotFoundException} When creator doesn't exist
 * 
 * @example
 * const content = await getCreatorContent('creator_123', { page: 1, limit: 10 });
 */
async function getCreatorContent(
  creatorId: string,
  options: PaginationOptions
): Promise<PaginatedResponse<Content>> {
  // Implementation
}
```

### 4.2 Inline Comments

```typescript
// GOOD: Explain WHY, not WHAT
// Cache for 1 hour because tier data rarely changes
const tiers = await cache.getOrSet('tiers', fetchTiers, 3600);

// GOOD: Warn about non-obvious behavior
// Note: Stripe webhook may fire multiple times for the same event
if (await isEventProcessed(event.id)) {
  return; // Idempotency check
}

// BAD: Stating the obvious
// Get user from database
const user = await userRepository.findById(id);
```

### 4.3 TODO Comments

```typescript
// TODO(username): Description of what needs to be done
// TODO(john): Implement rate limiting for upload endpoint

// FIXME: Description of the bug
// FIXME: Race condition when concurrent uploads

// HACK: Temporary workaround explanation
// HACK: Using setTimeout to wait for animation - replace with proper callback
```

---

## 5. Component Documentation

### 5.1 React Component Pattern

```typescript
/**
 * Button component with multiple variants and loading state.
 * 
 * @example
 * <Button variant="primary" size="lg" onClick={handleClick}>
 *   Submit
 * </Button>
 */
interface ButtonProps {
  /** Button style variant */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  /** Button size */
  size?: 'sm' | 'md' | 'lg';
  /** Shows loading spinner and disables button */
  loading?: boolean;
  /** Disables the button */
  disabled?: boolean;
  /** Click handler */
  onClick?: () => void;
  /** Button content */
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  onClick,
  children,
}: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }))}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading && <Spinner className="mr-2" />}
      {children}
    </button>
  );
}
```

---

## 6. API Documentation (Swagger)

### 6.1 Controller Documentation

```typescript
@Controller('content')
@ApiTags('Content')
@ApiBearerAuth()
export class ContentController {
  
  @Get()
  @ApiOperation({ summary: 'List all content' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'type', required: false, enum: ContentType })
  @ApiResponse({ status: 200, description: 'List of content items', type: ContentListResponse })
  async findAll(@Query() query: ContentQueryDto) {
    return this.contentService.findAll(query);
  }

  @Post()
  @ApiOperation({ summary: 'Create new content' })
  @ApiBody({ type: CreateContentDto })
  @ApiResponse({ status: 201, description: 'Content created successfully' })
  @ApiResponse({ status: 400, description: 'Validation error' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async create(@Body() dto: CreateContentDto, @User() user: UserEntity) {
    return this.contentService.create(dto, user);
  }
}
```

### 6.2 DTO Documentation

```typescript
export class CreateContentDto {
  @ApiProperty({ description: 'Content title', example: 'My First Video' })
  @IsString()
  @MinLength(3)
  @MaxLength(100)
  title: string;

  @ApiProperty({ description: 'Content description', required: false })
  @IsString()
  @MaxLength(2000)
  @IsOptional()
  description?: string;

  @ApiProperty({ description: 'Content type', enum: ContentType })
  @IsEnum(ContentType)
  type: ContentType;

  @ApiProperty({ description: 'Access tier', enum: Tier, default: 'free' })
  @IsEnum(Tier)
  tier: Tier;
}
```

---

## 7. README Structure

### 7.1 Project README Template

```markdown
# Nexora

> Multi-creator subscription platform for digital content.

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- MongoDB 7+
- Redis 7+

### Installation
\`\`\`bash
git clone https://github.com/nexora/nexora.git
cd nexora
npm install
cp .env.example .env
npm run dev
\`\`\`

## 📁 Project Structure
[Brief overview of folder structure]

## 🛠️ Tech Stack
[List of technologies used]

## 📚 Documentation
- [PRD](./docs/prd.md)
- [API Documentation](./docs/api.md)
- [Database Schema](./docs/database-schema.md)

## 🤝 Contributing
[Contribution guidelines]

## 📄 License
[License information]
```

---

## 8. Git Commit Messages

### 8.1 Conventional Commits

```
<type>(<scope>): <subject>

<body>

<footer>
```

### 8.2 Types

| Type | Description |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `style` | Code style (formatting, etc.) |
| `refactor` | Refactoring code |
| `test` | Adding tests |
| `chore` | Maintenance tasks |

### 8.3 Examples

```
feat(auth): add Google OAuth login

- Implement Google OAuth 2.0 strategy
- Add callback handling
- Update user model for OAuth

Closes #123

---

fix(content): resolve video upload timeout

Increase timeout from 30s to 120s for large video uploads.

---

docs(api): update authentication endpoint docs
```

---

## 9. Architecture Decision Records (ADRs)

### 9.1 ADR Template

```markdown
# ADR-001: Use MongoDB for Database

## Status
Accepted

## Context
Need to choose a database for storing content and user data.

## Decision
Use MongoDB with Mongoose ODM.

## Consequences
### Positive
- Flexible schema for varied content types
- Good TypeScript integration with Mongoose
- Easy horizontal scaling

### Negative
- No strong referential integrity
- Learning curve for team members familiar with SQL
```
