'use client'
import { useEffect } from "react";

export default function CategoryClient({ id }: { id: string }) {
  useEffect(() => {
    localStorage.setItem("categoryId", id);
  }, [id]);

  return null;
}