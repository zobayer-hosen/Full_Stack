import Head from "next/head";

interface TitleProps {
  page: string;
}

export default function Title({ page }: TitleProps) {
  return (
    <Head>
      <title>{`${page} | NextJS App`}</title>
    </Head>
  );
}
