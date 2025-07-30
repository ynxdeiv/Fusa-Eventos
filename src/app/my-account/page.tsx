"use client";
import PersonalData from "@/components/my-account/personal-data";
import EventData from "@/components/my-account/events-data";

export default function MyAccount() {
  return (
    <>
      <div className="flex flex-col gap-[16px]">
        <PersonalData />
        <EventData />
      </div>
    </>
  );
}
