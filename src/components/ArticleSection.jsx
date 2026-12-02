import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const categories = ["Highlight", "Cat", "Inspiration", "General"];

function SearchInput() {
  return (
    <div className="relative md:w-80">
      <Input
        placeholder="Search"
        className="h-11 pr-10 bg-white rounded-lg"
      />
      <Search
        size={18}
        className="absolute text-gray-400 -translate-y-1/2 right-3 top-1/2"
      />
    </div>
  );
}

function ArticleSection() {
  return (
    <section className="px-6 py-10 md:px-32">
      <h2 className="mb-6 text-2xl font-semibold text-gray-900">
        Latest articles
      </h2>

      <div className="flex flex-col gap-4 p-4 bg-[#EFEEEA] rounded-2xl md:flex-row md:items-center md:justify-between md:p-3">
        {/* Desktop: แท็บหมวดหมู่ (เข้มเฉพาะตอน hover) */}
        <div className="hidden gap-2 md:flex">
          {categories.map((category) => (
            <button
              key={category}
              className="px-5 py-3 text-sm font-medium text-gray-500 rounded-lg hover:bg-[#DAD6D1] hover:text-gray-800"
            >
              {category}
            </button>
          ))}
        </div>

        <div className="md:order-2">
          <SearchInput />
        </div>

        {/* Mobile: Select หมวดหมู่ */}
        <div className="md:hidden">
          <p className="mb-2 text-gray-500">Category</p>
          <Select defaultValue="Highlight">
            <SelectTrigger className="w-full h-11 bg-white rounded-lg">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </section>
  );
}

export default ArticleSection;