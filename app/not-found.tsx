import { Topbar } from "@/components/topbar";
import { Footer } from "@/components/footer";

function NotFound() {
  return (
    <div className="min-h-svh flex flex-col">
      <Topbar />
      <main className="mx-auto p-4 lg:p-8 pt-20 lg:pt-24 w-full max-w-7xl flex flex-1 items-center justify-center">
        <header className="text-custom-200">
          <h1 className="text-center text-6xl font-bold leading-normal">
            404
            <br /> Not Found
          </h1>
        </header>
      </main>
      <Footer />
    </div>
  );
}

export default NotFound;
