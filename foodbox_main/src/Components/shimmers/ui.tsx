import React from "react";

const ShimmerCard: React.FC = () => {
	return (
		<div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col cursor-pointer w-full max-w-[440px] mx-auto h-[500px]">
			{/* Image placeholder */}
			<div className="relative w-full h-60 sm:h-72 bg-gray-200 overflow-hidden">
				<div className="absolute inset-0 bg-gray-300/70 animate-pulse" />

				{/* Discount badge placeholder */}
				<div className="absolute top-3 left-3 w-16 h-6 bg-gray-200 rounded-md" />

				{/* Save icon placeholder */}
				<div className="absolute top-3 right-3 w-8 h-8 bg-gray-200 rounded-full" />
			</div>

			{/* Content */}
			<div className="p-5 flex flex-col justify-between flex-grow">
				<div>
					<div className="h-6 bg-gray-200 rounded w-3/4 mb-3" />
					<div className="h-4 bg-gray-200 rounded w-1/2 mb-3" />
					<div className="space-y-2">
						<div className="h-3 bg-gray-200 rounded w-full" />
						<div className="h-3 bg-gray-200 rounded w-5/6" />
					</div>
				</div>

				<div className="mt-auto flex flex-col gap-3">
					<div className="h-6 bg-gray-200 rounded w-1/3" />
					<div className="flex gap-3">
						<div className="h-10 bg-gray-200 rounded w-full" />
						<div className="h-10 bg-gray-200 rounded w-24" />
					</div>
				</div>
			</div>
		</div>
	);
};

const ShimmerGrid: React.FC<{ count?: number }> = ({ count = 6 }) => {
	return (
		<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
			{Array.from({ length: count }).map((_, i) => (
				<ShimmerCard key={i} />
			))}
		</div>
	);
};

const ShimmerSummary: React.FC = () => {
	return (
		<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
			<div className="bg-blue-50 rounded-lg shadow-md p-6 text-center border border-blue-200 animate-pulse">
				<div className="h-8 bg-gray-200 rounded w-24 mx-auto mb-3" />
				<div className="h-10 bg-gray-200 rounded w-32 mx-auto" />
			</div>
			<div className="bg-green-50 rounded-lg shadow-md p-6 text-center border border-green-200 animate-pulse">
				<div className="h-8 bg-gray-200 rounded w-24 mx-auto mb-3" />
				<div className="h-10 bg-gray-200 rounded w-32 mx-auto" />
			</div>
		</div>
	);
};

const ShimmerOrderList: React.FC<{ count?: number }> = ({ count = 3 }) => {
	return (
		<div className="space-y-6">
			{Array.from({ length: count }).map((_, i) => (
				<div key={i} className="bg-white border border-gray-200 rounded-lg shadow-lg p-5 animate-pulse">
					<div className="flex justify-between items-start mb-4 pb-3 border-b border-gray-100">
						<div className="w-3/4">
							<div className="h-5 bg-gray-200 rounded w-1/2 mb-2" />
							<div className="h-5 bg-gray-200 rounded w-1/3 mb-2" />
							<div className="h-4 bg-gray-200 rounded w-1/4" />
						</div>
						<div className="w-20">
							<div className="h-6 bg-gray-200 rounded w-full mb-2" />
						</div>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
						<div className="h-4 bg-gray-200 rounded w-1/3" />
					</div>

					<div className="mb-4">
						<div className="h-4 bg-gray-200 rounded w-1/4 mb-2" />
						<ul className="space-y-2">
							<li className="h-3 bg-gray-200 rounded w-full" />
							<li className="h-3 bg-gray-200 rounded w-5/6" />
							<li className="h-3 bg-gray-200 rounded w-2/3" />
						</ul>
					</div>

					<div className="text-right">
						<div className="h-10 bg-gray-200 rounded w-32 mx-auto md:mx-0" />
					</div>
				</div>
			))}
		</div>
	);
};

export { ShimmerSummary, ShimmerOrderList };

export default ShimmerGrid;
