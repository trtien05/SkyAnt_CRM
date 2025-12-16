"use client";

import { useParams } from "next/navigation";
import PeopleInfor from "@/components/people/PeopleInfor";
import TabContentRenderer from "./components/tab-content";
import { useCollaboratorData } from "./hooks/useCollaboratorData";

import ErrorMessage from "@/components/Error";
import { PeopleInfoType } from "@/type/user/people-info";
import CollaboratorNavbar from "./components/navbar";
import PendingStatus from "./components/pending-status";
import ApprovedStatus from "./components/approved-status";
import ContactedStatus from "./components/contacted-status";
import RejectedStatus from "./components/rejected-status";
import UpdateInfoStatus from "./components/update-info-status";
import TrainedStatus from "./components/trained-status";
import Loading from "@/components/Loading";

export default function CollaboratorDetailPage() {
  const params = useParams();
  const collaboratorId = params.id as string;
  const { collaborator, loading, refetch } =
    useCollaboratorData(collaboratorId);

  // Loading and error states
  if (loading) {
    return <Loading />;
  }

  if (!collaborator) {
    return (
      <ErrorMessage message="Không tìm thấy thông tin cộng tác viên" />
    );
  }

  return (
    <div className="main-container">
      {/* Main Content: 70% */}
      <div className="content-section">
        {/* Tab Navigation */}
        {["inactive", "active", "banned", "suspended"].includes(
          collaborator.status
        ) ? (
          <>
            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <p
                style={{
                  fontWeight: "600",
                  fontSize: "20px",
                  marginBottom: 0,
                }}
              >
                Thông tin cộng tác viên
              </p>

              <CollaboratorNavbar />
            </div>
            <div>
              <TabContentRenderer collaboratorId={collaboratorId} />
            </div>
          </>
        ) : (
          <>
            {collaborator.status === "pending" ? (
              <PendingStatus
                _id={collaborator._id}
                avatarUrl={collaborator.userId.image}
                identifyFrontSideUrl={collaborator.identifyFrontSide}
                identifyBackSideUrl={collaborator.identifyBackSide}
              />
            ) : null}
            {collaborator.status === "approved" ? (
              <ApprovedStatus
                _id={collaborator._id}
                code={collaborator.code}
                fullName={collaborator.userId.fullName}
                phone={collaborator.userId.phone}
              />
            ) : null}
            {collaborator.status === "rejected" ? (
              <RejectedStatus
                _id={collaborator._id}
                rejectReason={collaborator.rejectReason}
              />
            ) : null}
            {collaborator.status === "contacted" ? (
              <ContactedStatus _id={collaborator._id} />
            ) : null}
            {collaborator.status === "update-info" ? (
              <UpdateInfoStatus _id={collaborator._id} />
            ) : null}
            {collaborator.status === "trained" ? (
              <TrainedStatus _id={collaborator._id} />
            ) : null}
          </>
        )}
      </div>

      {/* User Info Sidebar: 30% */}
      <div className="sidebar-section">
        <PeopleInfor
          userInfor={
            {
              ...collaborator?.userId,
              code: collaborator?.code || "",
            } as PeopleInfoType
          }
          refetch={refetch}
        />
      </div>
    </div>
  );
}
