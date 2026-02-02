import { useState } from "react";
import Title from "../components/Title";
import UploadZone from "../components/UploadZone";
import { RectangleHorizontal, RectangleVertical } from "lucide-react";

const Generator = () => {
  const [name, setName] = useState("");
  const [productName, setProductName] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [aspectRatio, setAspectRatio] = useState(""); 
  const [userPrompt, setUserPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  
  const [productImage, setProductImage] = useState<File | null>(null);
  const [modelImage, setModelImage] = useState<File | null>(null);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "product" | "model"
  ) => {
    if (e.target.files && e.target.files[0]) {
      if (type === "product") {
        setProductImage(e.target.files[0]);
      } else {
        setModelImage(e.target.files[0]);
      }
    }
  };

  const handleGenerate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Log all data including the new userPrompt
    console.log("Generating with:", { 
        name, 
        productName, 
        productDescription, 
        aspectRatio, 
        userPrompt 
    });
    // Add your API call logic here
  };

  return (
    <div className="min-h-screen p-6 text-white md:p-12 mt-28">
      <form onSubmit={handleGenerate} className="mx-auto mb-40 max-w-5xl">
        <Title
          heading="Create In-Context Image"
          description="Upload your model and product images to generate stunning UGC, short-form videos and social posts"
        />

        <div className="flex items-start justify-between gap-12 max-sm:flex-col">
          {/* === LEFT COLUMN: Upload Zones === */}
          <div className="flex w-full flex-col gap-6 sm:max-w-[300px]">
            <UploadZone
              label="Product Image"
              file={productImage}
              onClear={() => setProductImage(null)}
              onChange={(e) => handleFileChange(e, "product")}
            />
            <UploadZone
              label="Model Image"
              file={modelImage}
              onClear={() => setModelImage(null)}
              onChange={(e) => handleFileChange(e, "model")}
            />
          </div>

          {/* === RIGHT COLUMN: Input Fields === */}
          <div className="flex-1 w-full flex flex-col gap-6">
            
            {/* Project Name */}
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-300">
                Project Name
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name your project"
                required
                className="w-full rounded-lg border-2 border-violet-200/10 bg-white/5 p-4 text-sm outline-none transition-all focus:border-violet-500/50"
              />
            </div>

            {/* Product Name */}
            <div>
              <label htmlFor="productName" className="mb-2 block text-sm font-medium text-gray-300">
                Product Name
              </label>
              <input
                type="text"
                id="productName"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="Enter the name of your product"
                required
                className="w-full rounded-lg border-2 border-violet-200/10 bg-white/5 p-4 text-sm outline-none transition-all focus:border-violet-500/50"
              />
            </div>

            {/* Product Description */}
            <div>
              <label htmlFor="productDescription" className="mb-2 block text-sm font-medium text-gray-300">
                Product Description{" "}
                <span className="text-xs text-violet-400">(Optional)</span>
              </label>
              <textarea
                id="productDescription"
                rows={4}
                value={productDescription}
                onChange={(e) => setProductDescription(e.target.value)}
                placeholder="Enter the description of the product"
                className="w-full resize-none rounded-lg border-2 border-violet-200/10 bg-white/5 p-4 text-sm outline-none transition-all focus:border-violet-500/50"
              />
            </div>

            {/* Aspect Ratio */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">Aspect Ratio</label>
              <div className="flex gap-4">
                {/* 9:16 Vertical */}
                <RectangleVertical
                  onClick={() => setAspectRatio("9:16")}
                  className={`p-2.5 h-12 w-12 rounded-lg bg-white/5 transition-all ring-2 cursor-pointer ${
                    aspectRatio === "9:16"
                      ? "ring-violet-500/50 bg-white/10 text-white"
                      : "ring-transparent text-gray-400 hover:bg-white/10"
                  }`}
                />

                {/* 16:9 Horizontal */}
                <RectangleHorizontal
                  onClick={() => setAspectRatio("16:9")}
                  className={`p-2.5 h-12 w-12 rounded-lg bg-white/5 transition-all ring-2 cursor-pointer ${
                    aspectRatio === "16:9"
                      ? "ring-violet-500/50 bg-white/10 text-white"
                      : "ring-transparent text-gray-400 hover:bg-white/10"
                  }`}
                />
              </div>
            </div>

            {/* User Prompt (NEW ADDITION) */}
            <div>
              <label htmlFor="userPrompt" className="mb-2 block text-sm font-medium text-gray-300">
                User Prompt{" "}
                <span className="text-xs text-violet-400">(Optional)</span>
              </label>
              <textarea
                id="userPrompt"
                rows={3}
                value={userPrompt}
                onChange={(e) => setUserPrompt(e.target.value)}
                placeholder="Describe the setting, lighting, or specific details for the generation..."
                className="w-full resize-none rounded-lg border-2 border-violet-200/10 bg-white/5 p-4 text-sm outline-none transition-all focus:border-violet-500/50"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="mt-2 w-full rounded-lg bg-violet-600 py-4 font-semibold text-white transition-transform hover:scale-[1.02] hover:bg-violet-500 active:scale-[0.98]"
            >
              Generate Image
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Generator;