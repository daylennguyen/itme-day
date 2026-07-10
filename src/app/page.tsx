"use client";

import { useState } from "react";

import { TextFx } from "@itme.day/rng-react-components";
import { motion } from "motion/react";

import { GobbyMascotHub } from "@/components/hub/gobby-mascot-hub";
import { HubHome } from "@/components/hub/hub-home";
import { RngDemoTabs } from "@/components/rng-demo-tabs";
import { SiteFooter } from "@/components/site-footer";
import { SlidingTabTrigger } from "@/components/sliding-tab-trigger";
import { Tabs, TabsContent, TabsList } from "@/components/ui/tabs";

export default function HomePage() {
  const [tab, setTab] = useState("home");

  return (
    <main className="mx-auto flex min-h-screen max-w-[600px] flex-col gap-14 px-6 pb-16 pt-[72px] sm:gap-14">
      <GobbyMascotHub />

      <Tabs
        value={tab}
        onValueChange={setTab}
        className="flex w-full flex-col gap-8"
      >
        <TabsList className="grid w-full grid-cols-3">
          <SlidingTabTrigger value="home" activeTab={tab}>
            Home
          </SlidingTabTrigger>
          <SlidingTabTrigger value="rng" activeTab={tab}>
            RNG
          </SlidingTabTrigger>
          <SlidingTabTrigger value="fx" activeTab={tab}>
            Text FX
          </SlidingTabTrigger>
        </TabsList>

        <TabsContent value="home" className="mt-0">
          <HubHome />
        </TabsContent>

        <TabsContent value="rng" className="mt-0 flex flex-col gap-6">
          <header className="flex flex-col gap-2">
            <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
              RNG
            </p>
            <h1 className="text-3xl font-semibold tracking-tight">
              Random generators
            </h1>
            <p className="text-muted-foreground">
              Dice, tables, and other tools from rng-react-components.
            </p>
          </header>

          <div className="rng-console-host -mx-6 rounded-2xl px-6 py-8">
            <RngDemoTabs />
          </div>
        </TabsContent>

        <TabsContent value="fx" className="mt-0">
          <motion.header
            className="mb-6 flex flex-col gap-2"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
              Text FX
            </p>
            <h1 className="text-3xl font-semibold tracking-tight">
              Goblin text renderer
            </h1>
            <p className="text-muted-foreground">
              RuneScape-style chat colours &amp; effects. Type, pick, and watch
              it move.
            </p>
          </motion.header>

          {/* The library bundles no font; supply the app's own face. */}
          <TextFx fontFamily={`var(--font-runescape), ui-sans-serif, sans-serif`} />
        </TabsContent>
      </Tabs>

      <SiteFooter />
    </main>
  );
}
