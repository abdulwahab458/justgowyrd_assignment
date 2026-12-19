import type { Person } from "../types/assignment";

interface OwnerAvatarsProps {
  owners: string[];
  peopleByInitials: ReadonlyMap<string, Person>;
  workItemId: string;
}

export function OwnerAvatars({
  owners,
  peopleByInitials,
  workItemId,
}: OwnerAvatarsProps) {
  const assignedPeople = owners.map((initials) => {
    const person = peopleByInitials.get(initials);
    if (!person) {
      throw new Error(
        `Work item "${workItemId}" references unknown owner initials "${initials}".`,
      );
    }
    return person;
  });

  if (assignedPeople.length === 0) {
    return (
      <span className="text-[9px] italic text-slate-400 dark:text-slate-500">
        Unassigned
      </span>
    );
  }

  return (
    <div
      aria-label={`Assigned to ${assignedPeople
        .map((person) => `${person.name}, ${person.role}`)
        .join("; ")}`}
      className="flex items-center -space-x-1.5"
    >
      {assignedPeople.map((person) => (
        <span
          aria-label={`${person.name}, ${person.role}`}
          className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-[8px] font-semibold text-slate-700 dark:border-slate-900 dark:bg-slate-700 dark:text-slate-100"
          key={person.initials}
          title={`${person.name} · ${person.role}`}
        >
          {person.initials}
        </span>
      ))}
    </div>
  );
}
