interface DynamicRoutePageProps {
  params: {
    id: string;
  };
}

export default function DynamicRoutePage({ params }: DynamicRoutePageProps) {
  return (
    <div>
      <h1>Welcome to the world of dynamic routing {params.id}</h1>
    </div>
  );
}
