module

public import Mathlib

/-! Direct count of ordered pairs of quadruples, with no distinctness restriction. -/

@[expose] public section

namespace GoldbachResearch.Lang

noncomputable section

def triples (A : Finset ℕ) := Fintype.piFinset fun _ : Fin 3 => A

def quads (A : Finset ℕ) := Fintype.piFinset fun _ : Fin 4 => A

def level {m : ℕ} (f : ℕ → ℤ) (x : Fin m → ℕ) : ℤ := ∑ i, f (x i)

private abbrev LangQuad := Fin 4 → ℕ
private abbrev LangOctet := LangQuad × LangQuad
private def langPrefix (x : LangQuad) : Fin 3 → ℕ := fun i => x i.castSucc
private def langLast (x : LangQuad) : ℕ := x (Fin.last 3)

private theorem langSplit (f : ℕ → ℤ) (x : LangQuad) :
    level f x = level f (langPrefix x) + f (langLast x) := by
  simpa only [level, langPrefix, langLast] using
    (Fin.sum_univ_castSucc (fun i : Fin 4 => f (x i)))

private theorem langQuadExt {x y : LangQuad}
    (h : langPrefix x = langPrefix y) (hl : langLast x = langLast y) : x = y := by
  funext i
  exact Fin.lastCases (n := 3) (motive := fun j => x j = y j) hl (fun j => congrFun h j) i

private theorem langFibreBound {α β : Type*} [DecidableEq β]
    (s : Finset α) (t : Finset β) (g : α → β) (C : ℕ)
    (hm : ∀ x ∈ s, g x ∈ t)
    (hf : ∀ y ∈ t, (s.filter fun x => g x = y).card ≤ C) :
    s.card ≤ t.card * C := by
  calc
    s.card = ∑ y ∈ t, (s.filter fun x => g x = y).card :=
      Finset.card_eq_sum_card_fiberwise (f := g) (s := s) (t := t)
        (fun x hx => hm x hx)
    _ ≤ ∑ _y ∈ t, C := Finset.sum_le_sum hf
    _ = t.card * C := by simp

/-- Two prefix fibre bounds plus singleton control pay the entire eighth moment. -/
theorem card_eighth_le_good_bad (A : Finset ℕ) (f : ℕ → ℤ)
    (B : Finset (Fin 3 → ℕ)) (G : ℕ)
    (hgood : ∀ N : ℤ,
      ((triples A).filter fun x => x ∉ B ∧ level f x = N).card ≤ G)
    (hone : ∀ N : ℤ, (A.filter fun x => f x = N).card ≤ 3) :
    (((quads A) ×ˢ (quads A)).filter fun z =>
      level f z.1 = level f z.2).card ≤ 2 * G * A.card ^ 5 + 3 * B.card ^ 2 * A.card := by
  classical
  let Q := quads A
  let E : Finset LangOctet := (Q ×ˢ Q).filter fun z => level f z.1 = level f z.2
  let E₁ := E.filter fun z => langPrefix z.1 ∉ B
  let E₂ := E.filter fun z => langPrefix z.2 ∉ B
  let E₀ := E.filter fun z => langPrefix z.1 ∈ B ∧ langPrefix z.2 ∈ B
  let g₁ : LangOctet → ℕ × LangQuad := fun z => (langLast z.1, z.2)
  let g₀ : LangOctet → ((Fin 3 → ℕ) × (Fin 3 → ℕ)) × ℕ :=
    fun z => ((langPrefix z.1, langPrefix z.2), langLast z.1)
  have hQ {x : LangQuad} (hx : x ∈ Q) : langPrefix x ∈ triples A ∧ langLast x ∈ A := by
    have h : ∀ i : Fin 4, x i ∈ A := by
      simpa only [Q, quads, Fintype.mem_piFinset] using hx
    constructor
    · simpa only [triples, Fintype.mem_piFinset, langPrefix] using
        (fun i : Fin 3 => h i.castSucc)
    · exact h (Fin.last 3)
  have hE {z : LangOctet} (hz : z ∈ E) : z.1 ∈ Q ∧ z.2 ∈ Q ∧ level f z.1 = level f z.2 := by
    obtain ⟨hp, hs⟩ := Finset.mem_filter.mp hz
    obtain ⟨ha, hb⟩ := Finset.mem_product.mp hp
    exact ⟨ha, hb, hs⟩
  have h₁ : E₁.card ≤ (A ×ˢ Q).card * G := by
    refine langFibreBound E₁ (A ×ˢ Q) g₁ G ?_ ?_
    · intro z hz
      obtain ⟨ha, hb, _⟩ := hE (Finset.mem_filter.mp hz).1
      exact Finset.mem_product.mpr ⟨(hQ ha).2, hb⟩
    · intro t _
      refine le_trans ?_ (hgood (level f t.2 - f t.1))
      refine Finset.card_le_card_of_injOn (fun z : LangOctet => langPrefix z.1) ?_ ?_
      · intro z hz
        obtain ⟨hz₁, heq⟩ := Finset.mem_filter.mp hz
        obtain ⟨hzE, hzB⟩ := Finset.mem_filter.mp hz₁
        obtain ⟨ha, _, hs⟩ := hE hzE
        have hlast : langLast z.1 = t.1 := congrArg Prod.fst heq
        have hright : z.2 = t.2 := congrArg Prod.snd heq
        refine Finset.mem_filter.mpr ⟨(hQ ha).1, hzB, ?_⟩
        rw [← hlast, ← hright]
        rw [langSplit f z.1] at hs
        exact eq_sub_of_add_eq hs
      · intro z hz w hw hp
        change z ∈ E₁.filter (fun u => g₁ u = t) at hz
        change w ∈ E₁.filter (fun u => g₁ u = t) at hw
        have heq := (Finset.mem_filter.mp hz).2.trans (Finset.mem_filter.mp hw).2.symm
        have hr : z.2 = w.2 := congrArg (fun t : ℕ × LangQuad => t.2) heq
        exact Prod.ext (langQuadExt hp (congrArg Prod.fst heq)) hr
  have h₂ : E₂.card ≤ E₁.card := by
    refine Finset.card_le_card_of_injOn Prod.swap ?_ ?_
    · intro z hz
      obtain ⟨hzE, hzB⟩ := Finset.mem_filter.mp hz
      obtain ⟨ha, hb, hs⟩ := hE hzE
      exact Finset.mem_filter.mpr ⟨Finset.mem_filter.mpr
        ⟨Finset.mem_product.mpr ⟨hb, ha⟩, hs.symm⟩, hzB⟩
    · intro z _ w _ heq
      exact Prod.ext (congrArg Prod.snd heq) (congrArg Prod.fst heq)
  have h₀ : E₀.card ≤ ((B ×ˢ B) ×ˢ A).card * 3 := by
    refine langFibreBound E₀ ((B ×ˢ B) ×ˢ A) g₀ 3 ?_ ?_
    · intro z hz
      obtain ⟨hzE, hleft, hright⟩ := Finset.mem_filter.mp hz
      obtain ⟨ha, _, _⟩ := hE hzE
      exact Finset.mem_product.mpr ⟨Finset.mem_product.mpr ⟨hleft, hright⟩, (hQ ha).2⟩
    · intro t _
      refine le_trans ?_ (hone (level f t.1.1 + f t.2 - level f t.1.2))
      refine Finset.card_le_card_of_injOn (fun z : LangOctet => langLast z.2) ?_ ?_
      · intro z hz
        obtain ⟨hz₀, heq⟩ := Finset.mem_filter.mp hz
        obtain ⟨_, hb, hs⟩ := hE (Finset.mem_filter.mp hz₀).1
        have hleft : langPrefix z.1 = t.1.1 := congrArg Prod.fst (congrArg Prod.fst heq)
        have hright : langPrefix z.2 = t.1.2 := congrArg Prod.snd (congrArg Prod.fst heq)
        have hlast : langLast z.1 = t.2 := congrArg Prod.snd heq
        refine Finset.mem_filter.mpr ⟨(hQ hb).2, ?_⟩
        rw [← hleft, ← hright, ← hlast]
        rw [langSplit f z.1, langSplit f z.2] at hs
        exact eq_sub_of_add_eq ((add_comm _ _).trans hs.symm)
      · intro z hz w hw hp
        change z ∈ E₀.filter (fun u => g₀ u = t) at hz
        change w ∈ E₀.filter (fun u => g₀ u = t) at hw
        have heq := (Finset.mem_filter.mp hz).2.trans (Finset.mem_filter.mp hw).2.symm
        exact Prod.ext
          (langQuadExt (congrArg Prod.fst (congrArg Prod.fst heq)) (congrArg Prod.snd heq))
          (langQuadExt (congrArg Prod.snd (congrArg Prod.fst heq)) hp)
  have hCover : E ⊆ (E₁ ∪ E₂) ∪ E₀ := by
    intro z hz
    by_cases hleft : langPrefix z.1 ∈ B
    · by_cases hright : langPrefix z.2 ∈ B
      · exact Finset.mem_union.mpr (Or.inr (Finset.mem_filter.mpr ⟨hz, hleft, hright⟩))
      · exact Finset.mem_union.mpr (Or.inl (Finset.mem_union.mpr
          (Or.inr (Finset.mem_filter.mpr ⟨hz, hright⟩))))
    · exact Finset.mem_union.mpr (Or.inl (Finset.mem_union.mpr
        (Or.inl (Finset.mem_filter.mpr ⟨hz, hleft⟩))))
  have hQc : Q.card = A.card ^ 4 := Fintype.card_piFinset_const A 4
  have h₁' : E₁.card ≤ G * A.card ^ 5 := by
    refine h₁.trans_eq ?_
    rw [Finset.card_product, hQc]
    ring
  have h₀' : E₀.card ≤ 3 * B.card ^ 2 * A.card := by
    refine h₀.trans_eq ?_
    simp only [Finset.card_product]
    ring
  change E.card ≤ _
  calc
    E.card ≤ ((E₁ ∪ E₂) ∪ E₀).card := Finset.card_le_card hCover
    _ ≤ (E₁ ∪ E₂).card + E₀.card := Finset.card_union_le _ _
    _ ≤ (E₁.card + E₂.card) + E₀.card := Nat.add_le_add_right (Finset.card_union_le _ _) _
    _ ≤ (G * A.card ^ 5 + G * A.card ^ 5) + 3 * B.card ^ 2 * A.card :=
      Nat.add_le_add (Nat.add_le_add h₁' (h₂.trans h₁')) h₀'
    _ = _ := by ring

end

end GoldbachResearch.Lang
