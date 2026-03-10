interface PostPageProps {
  params: { slug: string };
}

export default function PostDetailPage({ params }: PostPageProps) {
  return <main>Chi tiết bài viết: {params.slug}</main>;
}
