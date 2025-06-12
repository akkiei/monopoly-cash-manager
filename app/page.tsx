import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import HomPage from "@/components/homepage";
export default async function Page() {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  // const { data } = await supabase.from("game").select("id, host_name");
  // log("data:", data);
  // return (
  //   <ul>
  //     {data?.map((game) => (
  //       <li key={game.id}>{game.host_name}</li>
  //     ))}
  //   </ul>
  // );

  // Home page

  // create Game

  // game

  return (
    <div>
      <HomPage />
    </div>
  );
}
