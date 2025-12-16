import React from 'react';
import { motion } from 'framer-motion';

const Home = () => {
    const units = [
        {
            name: 'Vocal Team',
            desc: 'Woozi, Jeonghan, Joshua, DK, Seungkwan',
            color: 'from-brand-rosequartz to-red-100',
        },
        {
            name: 'Hip-Hop Team',
            desc: 'S.Coups, Wonwoo, Mingyu, Vernon',
            color: 'from-brand-serenity to-blue-100',
        },
        {
            name: 'Performance Team',
            desc: 'Hoshi, Jun, The8, Dino',
            color: 'from-purple-300 to-purple-100',
        },
    ];

    return (
        <div className="bg-slate-50">
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-brand-rosequartz via-white to-brand-serenity">
                <div className="absolute inset-0 bg-white/30 backdrop-blur-[2px]" />

                <div className="relative z-10 text-center px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-brand-serenity font-bold tracking-widest uppercase text-sm mb-4">
                            Say the name
                        </h2>
                        <h1 className="text-6xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-rosequartz to-brand-serenity drop-shadow-sm mb-6">
                            SEVENTEEN
                        </h1>
                        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-8 font-light">
                            13 Members + 3 Units + 1 Team = 17
                        </p>
                    </motion.div>
                </div>

                {/* Decorative Floating Elements */}
                <motion.div
                    animate={{ y: [0, -20, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="absolute top-1/4 left-1/4 w-32 h-32 bg-brand-rosequartz/20 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{ y: [0, 20, 0] }}
                    transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                    className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-brand-serenity/20 rounded-full blur-3xl"
                />
            </section>

            {/* Intro Section */}
            <section className="py-20 px-4 max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Who is SEVENTEEN?</h2>
                    <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        SEVENTEEN is a South Korean boy band formed by Pledis Entertainment.
                        The group is known for their self-producing skills, with members heavily involved in songwriting,
                        choreography, and other aspects of their music and performances.
                    </p>
                </div>

                {/* Units Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {units.map((unit, index) => (
                        <motion.div
                            key={unit.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            whileHover={{ y: -5 }}
                            className={`p-8 rounded-2xl bg-gradient-to-br ${unit.color} shadow-lg hover:shadow-xl transition-all`}
                        >
                            <h3 className="text-2xl font-bold text-gray-800 mb-2">{unit.name}</h3>
                            <div className="h-1 w-12 bg-white/50 rounded-full mb-4" />
                            <p className="text-gray-700 font-medium">
                                {unit.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Visual Break */}
            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto text-center px-4">
                    <h3 className="text-4xl font-bold text-brand-serenity mb-8">"Rose Quartz & Serenity"</h3>
                    <div className="flex h-32 rounded-3xl overflow-hidden shadow-inner">
                        <div className="flex-1 bg-brand-rosequartz flex items-center justify-center text-white/50 font-bold">#F7CAC9</div>
                        <div className="flex-1 bg-brand-serenity flex items-center justify-center text-white/50 font-bold">#92A8D1</div>
                    </div>
                    <p className="mt-8 text-gray-500">The official colors that represent the warmth and clarity of SEVENTEEN and Carats.</p>
                </div>
            </section>
        </div>
    );
};

export default Home;
