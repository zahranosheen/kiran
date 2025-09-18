"use client";

export default function About() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-6 bg-white">
      <h1 className="text-3xl font-bold text-green-600 mb-4">About Our School</h1>
      <p className="text-lg text-gray-700 max-w-2xl mb-6">
        At Bright Future School, we focus on academic excellence, character building, 
        and extracurricular activities. Our teachers are passionate and experienced, 
        ensuring that every child reaches their full potential.
      </p>
      <img
        src="desktop.jpg"
        alt="Students in Classroom"
        className="rounded-lg shadow-lg"
      />
    </div>
  );
}
