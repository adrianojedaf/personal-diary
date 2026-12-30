// EntryList.jsx — the homepage list of entries. Yours to write.
//
// The marker below names a requirement from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads it.

// FR011 — Homepage list.
// The entries, rendered newest first. The sorting is a comparator over dates —
// the agent can write that part with you. Turning the sorted data into cards on
// the page is the part that is yours.

import { EntryCard } from "./EntryCard";

export function EntryList() {
  return (
    <>
      <div class="mx-auto grid max-w-[86rem] grid-cols-1 gap-3 px-5 pb-20 sm:grid-cols-2 sm:gap-5 sm:px-8 md:grid-cols-3 lg:grid-cols-4">
        <EntryCard imgSrc='https://images.pexels.com/photos/1525041/pexels-photo-1525041.jpeg' title={'Lorem Ipsum dolor asimet'}/>
      </div>
    </>
  )
}