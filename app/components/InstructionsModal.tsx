"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";

const InstructionsModal = () => {
  const [open, setOpen] = useState(true);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>طريقة لعب اللعبة 🎲</DialogTitle>
        </DialogHeader>
        <div className="space-y-3 text-sm">
          <p>1. أول حاجة، هتكتب أسماء كل الأشخاص اللي هيلعبوا.</p>
          <p>2. اللعبة هتختار اسم لاعب عشوائي.</p>
          <p>3. اللاعب ده هيضغط على <strong>Reveal</strong> عشان يشوف الجملة المموهة.</p>
          <p>4. المطلوب من اللاعب: يألف قصة من خياله ويضيف فيها الجملة اللي ظهرت له.</p>
          <p>5. قبل ما باقي اللاعبين يعملوا <strong>Vote</strong>، لازم اللاعب يقول إيه الجملة عشان ميضحكش ع صحابه.</p>
          <p>6. بعد ما كل اللاعبين يخلصوا أدوارهم، تظهر النتائج النهائية.</p>
          <p>7. اللاعب اللي عنده أعلى score يحكم على الأقل score، اوالكل يتفق على الحكم النهائي.</p>
          <p className="mt-2 font-semibold text-center">
            ليلة سعيدة من أخواتكم: JOX, B7R, LINO, MANO, N3OMA 😄
          </p>
        </div>
        <DialogFooter>
          <Button onClick={() => setOpen(false)}>فهمت، نبدأ اللعبة</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default InstructionsModal;
