import UploadForm from "@/components/UploadForm";

const Page = () => {
    return (
        <main className="wrapper container">
            <div className="mx-auto max-w-180 space-y-10">
                <section className="flex flex-col gap-5">
                    <h1 className="page-title-xl">Upload Your Book</h1>
                    <p className="subtitle">Upload a PDF and start
                        chatting with your book.</p>
                </section>

                <UploadForm />
            </div>
        </main>

    )
}
export default Page
