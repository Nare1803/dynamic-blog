"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function togglePublishStatus(id: string, currentStatus: boolean) {
  await prisma.post.update({
    where: { id },
    data: { published: !currentStatus },
  });
  revalidatePath(`/blog/${id}`);
  revalidatePath("/blog");
  revalidatePath("/blog/admin");
}

export async function deletePost(id: string, wasDraft: boolean) {
  await prisma.post.delete({ where: { id } });

  revalidatePath("/blog");
  revalidatePath("/blog/admin");

  // Smart redirect: If it was a draft, go back to drafts.
  if (wasDraft) {
    redirect("/blog/admin");
  } else {
    redirect("/blog");
  }
}
export async function updatePost(
  id: string,
  wasDraft: boolean,
  formData: FormData,
) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;

  await prisma.post.update({
    where: { id },
    data: { title, content },
  });

  revalidatePath(`/blog/${id}`);
  revalidatePath("/blog");
  revalidatePath("/blog/admin");

  if (wasDraft) {
    redirect("/blog/admin");
  } else {
    redirect("/blog");
  }
}

export async function createPost(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const published = formData.get("published") === "on";

  const post = await prisma.post.create({
    data: { title, content, published },
  });

  revalidatePath("/blog");
  revalidatePath("/blog/admin");

  redirect(`/blog/${post.id}`);
}
