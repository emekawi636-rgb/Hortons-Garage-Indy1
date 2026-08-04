import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";

export default function NotFound() {
  return (
    <>
      <PageHeader
        kicker="Error 404"
        crumbs={[{ label: "Lost in the bay" }]}
        title={
          <>
            This service bay is <span className="text-neon">empty.</span>
          </>
        }
        description="The page you're looking for has been moved, retired, or never hit the lift. Let's get you back on the road."
      >
        <div className="mt-9 flex justify-center">
          <Button href="/" size="lg">
            Back To Home
          </Button>
        </div>
      </PageHeader>
    </>
  );
}
