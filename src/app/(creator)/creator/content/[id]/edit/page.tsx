"use client"

import React from "react"
import NewContentPage from "../../new/page"

// Reusing the NEW page logic for EDIT, in a real app would load data
export default function EditContentPage({ params }: { params: { id: string }}) {
  return (
    <NewContentPage />
  )
}
