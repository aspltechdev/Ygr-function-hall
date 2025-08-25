import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import SEO from "../components/seo";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <SEO
        title="Page Not Found - YGR Function Hall Coimbatore | 404 Error"
        description="The page you're looking for doesn't exist. Return to YGR Function Hall Coimbatore - Premier wedding venue and catering services in Tamil Nadu."
        keywords="YGR Function Hall, page not found, 404 error, Coimbatore wedding venue, function hall Coimbatore, event venue Tamil Nadu"
        ogTitle="Page Not Found - YGR Function Hall Coimbatore"
        ogDescription="The page you're looking for doesn't exist. Visit our homepage to explore YGR Function Hall's premium wedding and event services in Coimbatore."
        canonicalUrl="https://ygrfunctionhall.com/404"
      />
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <h1 className="text-2xl font-bold text-gray-900">404 Page Not Found</h1>
          </div>

          <p className="mt-4 text-sm text-gray-600">
            The page you're looking for doesn't exist. Return to our homepage to explore YGR Function Hall's services.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
