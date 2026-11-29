import Avatar from "@/components/avatar";
import { Group } from "@/app/types";
interface FriendCardProps {
  group: Group;
  onClick: (friendId: string) => void;
  isActive: boolean;
}

export default function GroupCard({ group, onClick, isActive }: FriendCardProps) {
  return (
    <button
      onClick={() => !isActive && onClick(group.group_id)}
      className={`p-4 rounded-xl mb-2 w-full text-left ${
        isActive ? "bg-[var(--primary)]" : "hover:bg-[var(--accent)] hover:text-white"
      }`}
      disabled={isActive}
    >
      <div className="flex gap-2 flex-row items-center h-5">
        <Avatar size="sm" url={group.avatar_url} />
        <h3 className={`text-lg font-bold ${isActive ? "text-white" : ""}`}>
          {group.group_name}
        </h3>
      </div>
    </button>
  );
}