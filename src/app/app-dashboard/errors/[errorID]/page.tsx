import { AppDashboardWrapper } from "@/components/AppDashboardWrapper";
import BreadcrumbsAdminPanel from "@/components/BreadcrumbsAdminPanel"
import { ErrorLogItem } from "@/components/ErrorLogItem";
import { IErrorLog } from "@/interfaces/interfaces";
import { connectDB } from "@/lib/mongo"
import { ErrorLog } from "@/models/ErrorLog";
import { Metadata } from "next"
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { errorID } = await params
  return {
    title: `Error ID: ${errorID}`,
  }
}

type Props = {
  params: Promise<{ errorID: string }>;
};

export default async function AppDashboardErrorIDPage({ params }: Props) {
  const { errorID } = await params;

  await connectDB()
  const errorLogDB = await ErrorLog.findById(errorID).lean<IErrorLog>();

  if (!errorLogDB) {
    return notFound()
  }

  const errorLog = {
    ...errorLogDB,
    _id: errorLogDB._id?.toString(),
    context: {
      ...errorLogDB.context,
      input: JSON.stringify(errorLogDB.context.input),
    },
  };

  return (
    <AppDashboardWrapper>
      <BreadcrumbsAdminPanel />
      <ErrorLogItem
        _id={errorLog._id || ""}
        createdAt={errorLog.createdAt}
        env={errorLog.env}
        message={errorLog.message}
        action={errorLog.context.action}
        component={errorLog.context.component}
        input={errorLog.context.input}
        route={errorLog.context.route}
        url={errorLog.context.url}
        userID={errorLog.context.userID}
        isSolved={errorLog.isSolved}
        showFull
      />
    </AppDashboardWrapper>
  );
}
