import PriceOption from '../PriceOption/PriceOption.jsx'

const PriceOptions = () => {

    const priceOptions = [
  {
    id: 1,
    name: "Basic",
    price: 1000,
    duration: "1 Month",
    features: [
      "Gym Equipment Access",
      "Locker Room Access",
      "Basic Workout Guidance",
      "3 Days Per Week Access",
      "Cardio Equipment Access"
    ]
  },
  {
    id: 2,
    name: "Standard",
    price: 2500,
    duration: "3 Months",
    features: [
      "Unlimited Gym Access",
      "Locker Room Access",
      "Personal Workout Plan",
      "Basic Fitness Assessment",
      "5 Days Per Week Access"
    ]
  },
  {
    id: 3,
    name: "Premium",
    price: 4500,
    duration: "6 Months",
    features: [
      "Unlimited Gym Access",
      "Personal Workout Plan",
      "Monthly Fitness Assessment",
      "Nutrition Guidance",
      "Group Fitness Classes"
    ]
  },
  {
    id: 4,
    name: "Professional",
    price: 7500,
    duration: "9 Months",
    features: [
      "Unlimited Gym Access",
      "Dedicated Personal Trainer",
      "Customized Workout Plan",
      "Nutrition Consultation",
      "Monthly Body Composition Check"
    ]
  },
];
    return (
      <section
        id="pricing"
        className="mx-auto w-full max-w-[1600px] px-4 py-10"
      >
        <h2 className="mb-6 text-center text-2xl font-bold text-white">
          Best Price Options in the Market
        </h2>

        <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {priceOptions.map((option) => (
            <PriceOption key={option.id} options={option} />
          ))}
        </div>
      </section>
    )
};

export default PriceOptions;