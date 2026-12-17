module

public import Mathlib.Algebra.Order.BigOperators.Ring.Finset
public import Mathlib.Data.Nat.ModEq
public import Mathlib.Basic.Real.Basic
public import Mathlib.Tactic.Ring

@[expose] public section

/-!
# Finite weighted dilation of marked gap mass

Regroup the actual integer quadruples by their common sum and the residue of
one root. Refining that residue into `P` cells and applying Cauchy–Schwarz gives
an exact, Fourier-free proof of the positive projection. The same finite stock
and the same root weights are used throughout.
-/

open Finset
open scoped BigOperators

namespace GoldbachResearch.SmoothEnergy

/-- Actual ordered pairs with the same key in a finite stock. -/
def matchingPairs {α β : Type*} [DecidableEq α] [DecidableEq β]
    (A : Finset α) (f : α → β) : Finset (α × α) :=
  (A ×ˢ A).filter (fun p => f p.1 = f p.2)

/-- Weight of actual ordered pairs with the same key. -/
def weightedMatchingMass {α β : Type*} [DecidableEq α] [DecidableEq β]
    (A : Finset α) (f : α → β) (w : α → ℝ) : ℝ :=
  ∑ p ∈ matchingPairs A f, w p.1 * w p.2

private theorem matchMass_eq_fibers {α β : Type*} [DecidableEq α] [DecidableEq β]
    (A : Finset α) (B : Finset β) (f : α → β) (w : α → ℝ)
    (hf : ∀ a ∈ A, f a ∈ B) :
    weightedMatchingMass A f w = ∑ b ∈ B, (∑ a ∈ A.filter (fun a => f a = b), w a)^2 := by
  have hMap : ∀ p ∈ matchingPairs A f, f p.1 ∈ B := fun p hp =>
    hf _ (Finset.mem_product.mp (Finset.mem_filter.mp hp).1).1
  unfold weightedMatchingMass
  rw [← Finset.sum_fiberwise_of_maps_to hMap (fun p => w p.1 * w p.2)]
  apply Finset.sum_congr rfl
  intro b _
  have hProduct : (matchingPairs A f).filter (fun p => f p.1 = b) =
      (A.filter (fun a => f a = b)) ×ˢ (A.filter (fun a => f a = b)) := by
    ext p
    simp only [matchingPairs, mem_filter, mem_product]
    constructor
    · rintro ⟨⟨⟨h₁,h₂⟩, he⟩, hb⟩
      exact ⟨⟨h₁,hb⟩,⟨h₂,he.symm.trans hb⟩⟩
    · rintro ⟨⟨h₁,hb⟩,⟨h₂,hb'⟩⟩
      exact ⟨⟨⟨h₁,h₂⟩,hb.trans hb'.symm⟩,hb⟩
  rw [hProduct, Finset.sum_product]
  simp only [pow_two, Finset.mul_sum, mul_comm]

private theorem matchMass_refine {α β : Type*} [DecidableEq α] [DecidableEq β]
    (A : Finset α) (f : α → β) (g : α → ℕ) (w : α → ℝ) (P : ℕ)
    (hg : ∀ a ∈ A, g a < P) :
    weightedMatchingMass A f w ≤ (P : ℝ) * weightedMatchingMass A (fun a => (f a, g a)) w := by
  let B := A.image f
  have hf : ∀ a ∈ A, f a ∈ B := fun a ha => mem_image_of_mem f ha
  have hfg : ∀ a ∈ A, (f a,g a) ∈ B ×ˢ range P :=
    fun a ha => mem_product.mpr ⟨hf a ha, mem_range.mpr (hg a ha)⟩
  rw [matchMass_eq_fibers A B f w hf,
    matchMass_eq_fibers A (B ×ˢ range P) (fun a => (f a,g a)) w hfg,
    Finset.sum_product, Finset.mul_sum]
  apply Finset.sum_le_sum
  intro b hb
  let C := A.filter (fun a => f a = b)
  have hC : ∀ a ∈ C, g a ∈ range P :=
    fun a ha => mem_range.mpr (hg a (mem_filter.mp ha).1)
  change (∑ a ∈ C, w a)^2 ≤ (P : ℝ) *
    ∑ c ∈ range P, (∑ a ∈ A.filter (fun a => (f a,g a) = (b,c)), w a)^2
  rw [← Finset.sum_fiberwise_of_maps_to hC w]
  have hfilter (c : ℕ) : C.filter (fun a => g a = c) =
      A.filter (fun a => (f a,g a) = (b,c)) := by
    ext a
    simp only [C, mem_filter, Prod.mk.injEq]
    exact and_assoc
  simp_rw [← hfilter]
  simpa using Finset.sum_mul_sq_le_sq_mul_sq (range P)
    (fun _ => (1 : ℝ)) (fun c => ∑ a ∈ C.filter (fun a => g a = c), w a)

/-- The product weight of a pair. -/
def productRootWeight (w : ℕ → ℝ) (p : ℕ × ℕ) : ℝ := w p.1 * w p.2

/-- The common sum and the residue of the first root. -/
def sumResidueKey (m : ℕ) (p : ℕ × ℕ) : ℕ × ℕ := (p.1+p.2,p.1%m)

/-- The signed integer difference of a pair; no truncated natural subtraction. -/
def signedGap (p : ℕ × ℕ) : ℤ := (p.1 : ℤ) - p.2

/-- Pairs of actual roots of the same residue modulo the given integer. -/
def congruentPairs (A : Finset ℕ) (m : ℕ) : Finset (ℕ × ℕ) :=
  (A ×ˢ A).filter (fun p => p.1 % m = p.2 % m)

private theorem matchMass_congr {α β γ : Type*} [DecidableEq α] [DecidableEq β]
    [DecidableEq γ] (A : Finset α) (f : α → β) (g : α → γ) (w : α → ℝ)
    (h : ∀ a b, f a = f b ↔ g a = g b) : weightedMatchingMass A f w = weightedMatchingMass A g w := by
  unfold weightedMatchingMass matchingPairs
  simp_rw [h]

private theorem refine_sumResidue (A : Finset ℕ) (w : ℕ → ℝ) (D P : ℕ) (hP : 0 < P) :
    weightedMatchingMass (A ×ˢ A) (sumResidueKey D) (productRootWeight w) ≤
      (P : ℝ) * weightedMatchingMass (A ×ˢ A) (sumResidueKey (D*P)) (productRootWeight w) := by
  have H := matchMass_refine (A ×ˢ A) (sumResidueKey D)
    (fun p => p.1 / D % P) (productRootWeight w) P (fun p _ => Nat.mod_lt _ hP)
  have eq : weightedMatchingMass (A ×ˢ A) (fun p => (sumResidueKey D p, p.1 / D % P)) (productRootWeight w) =
      weightedMatchingMass (A ×ˢ A) (sumResidueKey (D*P)) (productRootWeight w) := by
    apply matchMass_congr
    intro a b
    simp only [sumResidueKey, Prod.mk.injEq]
    constructor
    · rintro ⟨⟨hs,hr⟩,hq⟩
      exact ⟨hs,by simp only [Nat.mod_mul,hr,hq]⟩
    · rintro ⟨hs,hr⟩
      exact ⟨⟨hs,by simpa using congrArg (fun n : ℕ => n % D) hr⟩,
        by simpa only [Nat.mod_mul_right_div_self] using
          congrArg (fun n : ℕ => n / D) hr⟩
  simpa only [eq] using H

/-- Weighted square mass of all signed gaps divisible by `m`, including zero. -/
noncomputable def weightedModEnergy (A : Finset ℕ) (w : ℕ → ℝ) (m : ℕ) : ℝ :=
  weightedMatchingMass (congruentPairs A m) signedGap (productRootWeight w)

/-- Weighted energy grouped by the true sum and one residue. -/
noncomputable def weightedSumResidueEnergy (A : Finset ℕ) (w : ℕ → ℝ) (m : ℕ) : ℝ :=
  weightedMatchingMass (A ×ˢ A) (sumResidueKey m) (productRootWeight w)

/-- A coordinate permutation preserves the actual weighted integer quadruples. -/
theorem weightedModEnergy_eq_sumResidue (A : Finset ℕ) (w : ℕ → ℝ) (m : ℕ) :
    weightedModEnergy A w m = weightedSumResidueEnergy A w m := by
  classical
  unfold weightedModEnergy weightedSumResidueEnergy weightedMatchingMass
  let toSum := fun p : (ℕ × ℕ) × (ℕ × ℕ) => ((p.1.1,p.2.2),(p.1.2,p.2.1))
  let toGap := fun p : (ℕ × ℕ) × (ℕ × ℕ) => ((p.1.1,p.2.1),(p.2.2,p.1.2))
  refine Finset.sum_bij' (fun p _ => toSum p) (fun p _ => toGap p) ?_ ?_ ?_ ?_ ?_
  · rintro ⟨⟨x,y⟩,⟨z,w'⟩⟩ hp
    change ((x,y),(z,w')) ∈ matchingPairs (congruentPairs A m) signedGap at hp
    change ((x,w'),(y,z)) ∈ matchingPairs (A ×ˢ A) (sumResidueKey m)
    obtain ⟨hp, hd⟩ := Finset.mem_filter.mp hp
    obtain ⟨p₁,p₂⟩ := Finset.mem_product.mp hp
    obtain ⟨p₁,hxy⟩ := Finset.mem_filter.mp p₁
    obtain ⟨p₂,_⟩ := Finset.mem_filter.mp p₂
    obtain ⟨hx,hy⟩ := Finset.mem_product.mp p₁
    obtain ⟨hz,hw⟩ := Finset.mem_product.mp p₂
    refine Finset.mem_filter.mpr ⟨Finset.mem_product.mpr
      ⟨Finset.mem_product.mpr ⟨hx,hw⟩,Finset.mem_product.mpr ⟨hy,hz⟩⟩,?_⟩
    simp only [signedGap] at hd
    exact Prod.ext (by simp only [sumResidueKey]; omega) hxy
  · rintro ⟨⟨x,w'⟩,⟨y,z⟩⟩ hp
    change ((x,w'),(y,z)) ∈ matchingPairs (A ×ˢ A) (sumResidueKey m) at hp
    change ((x,y),(z,w')) ∈ matchingPairs (congruentPairs A m) signedGap
    obtain ⟨hp, he⟩ := Finset.mem_filter.mp hp
    obtain ⟨p₁,p₂⟩ := Finset.mem_product.mp hp
    obtain ⟨hx,hw⟩ := Finset.mem_product.mp p₁
    obtain ⟨hy,hz⟩ := Finset.mem_product.mp p₂
    have hs : x + w' = y + z := congrArg Prod.fst he
    have hm : x ≡ y [MOD m] := congrArg Prod.snd he
    have H : x + w' ≡ y + z [MOD m] := hs ▸ Nat.ModEq.refl _
    have hzW : z ≡ w' [MOD m] := (hm.add_left_cancel H).symm
    refine Finset.mem_filter.mpr ⟨Finset.mem_product.mpr
      ⟨Finset.mem_filter.mpr ⟨Finset.mem_product.mpr ⟨hx,hy⟩,hm⟩,
        Finset.mem_filter.mpr ⟨Finset.mem_product.mpr ⟨hz,hw⟩,hzW⟩⟩,?_⟩
    simp only [signedGap]
    omega
  · rintro ⟨⟨_,_⟩,⟨_,_⟩⟩ _
    rfl
  · rintro ⟨⟨_,_⟩,⟨_,_⟩⟩ _
    rfl
  · rintro ⟨⟨_,_⟩,⟨_,_⟩⟩ _
    simp only [toSum, productRootWeight]
    ring

/-- Finite weighted projection to gaps divisible by `DP`. No primality is needed. -/
theorem weightedModEnergy_le_mul (A : Finset ℕ) (w : ℕ → ℝ) (D P : ℕ) (hP : 0 < P) :
    weightedModEnergy A w D ≤ (P : ℝ) * weightedModEnergy A w (D*P) := by
  simp only [weightedModEnergy_eq_sumResidue, weightedSumResidueEnergy]
  exact refine_sumResidue A w D P hP

/-- The actual weighted signed gap representation count. -/
def weightedSignedGap (A : Finset ℕ) (w : ℕ → ℝ) (h : ℤ) : ℝ :=
  ∑ p ∈ (A ×ˢ A).filter (fun p => signedGap p = h), productRootWeight w p

private theorem congruent_iff_dvd (m : ℕ) (p : ℕ × ℕ) :
    p.1 % m = p.2 % m ↔ (m : ℤ) ∣ signedGap p := by
  change p.1 ≡ p.2 [MOD m] ↔ (m : ℤ) ∣ (p.1 : ℤ) - p.2
  rw [Nat.modEq_iff_dvd]
  simp only [← neg_sub (p.1 : ℤ) p.2, Int.dvd_neg]

/-- Exact signed-gap square sum, over any finite inventory containing the actual gaps. -/
theorem weightedModEnergy_eq_signedGapSum (A : Finset ℕ) (w : ℕ → ℝ) (m : ℕ)
    (H : Finset ℤ) (hH : ∀ p ∈ A ×ˢ A, signedGap p ∈ H) :
    weightedModEnergy A w m =
      ∑ h ∈ H, if (m : ℤ) ∣ h then (weightedSignedGap A w h)^2 else 0 := by
  unfold weightedModEnergy
  have hMap : ∀ p ∈ congruentPairs A m, signedGap p ∈ H :=
    fun p hp => hH _ (mem_filter.mp hp).1
  rw [matchMass_eq_fibers (congruentPairs A m) H signedGap (productRootWeight w) hMap]
  apply Finset.sum_congr rfl
  intro h _
  by_cases hd : (m : ℤ) ∣ h
  · have hf : (congruentPairs A m).filter (fun p => signedGap p = h) =
        (A ×ˢ A).filter (fun p => signedGap p = h) := by
      ext p
      simp only [congruentPairs, mem_filter, congruent_iff_dvd]
      constructor
      · rintro ⟨⟨hp,_⟩,he⟩
        exact ⟨hp,he⟩
      · rintro ⟨hp,he⟩
        exact ⟨⟨hp,he ▸ hd⟩,he⟩
    rw [ite_eq_left hd, hf, weightedSignedGap]
  · have hf : (congruentPairs A m).filter (fun p => signedGap p = h) = ∅ := by
      apply Finset.eq_empty_iff_forall_notMem.mpr
      intro p hp
      simp only [congruentPairs, mem_filter, congruent_iff_dvd] at hp
      exact hd (hp.2 ▸ hp.1.2)
    simp [ite_eq_right hd, hf]

/-- The zero gap is exactly the squared `ℓ²` norm of the root weights; it does not depend on the marked divisor. -/
theorem weightedSignedGap_zero (A : Finset ℕ) (w : ℕ → ℝ) :
    weightedSignedGap A w 0 = ∑ n ∈ A, w n ^ 2 := by
  unfold weightedSignedGap
  refine Finset.sum_bij' (fun p _ => p.1) (fun n _ => (n,n)) ?_ ?_ ?_ ?_ ?_
  · intro p hp
    exact (mem_product.mp (mem_filter.mp hp).1).1
  · intro n hn
    exact Finset.mem_filter.mpr ⟨Finset.mem_product.mpr ⟨hn,hn⟩,sub_self _⟩
  · intro p hp
    have hh := (mem_filter.mp hp).2
    have he : p.1 = p.2 := by simp only [signedGap] at hh; omega
    exact Prod.ext rfl he
  · intro n hn
    rfl
  · intro p hp
    have hh := (mem_filter.mp hp).2
    have he : p.1 = p.2 := by simp only [signedGap] at hh; omega
    simp [productRootWeight, ← he, pow_two]

/-- A finite signed-gap inventory containing zero and every actual pair difference. -/
def gapInventory (A : Finset ℕ) : Finset ℤ := insert 0 ((A ×ˢ A).image signedGap)

/-- Nonzero weighted gap mass, retaining the literal divisibility gate on signed gaps. -/
noncomputable def weightedNonzeroModEnergy (A : Finset ℕ) (w : ℕ → ℝ) (m : ℕ) : ℝ :=
  ∑ h ∈ (gapInventory A).erase 0, if (m : ℤ) ∣ h then (weightedSignedGap A w h)^2 else 0

/-- Exact diagonal removal for arbitrary real root weights. -/
theorem weightedModEnergy_eq_nonzero_add_diag (A : Finset ℕ) (w : ℕ → ℝ) (m : ℕ) :
    weightedModEnergy A w m =
      weightedNonzeroModEnergy A w m + (∑ n ∈ A, w n ^ 2)^2 := by
  have h0 : (0 : ℤ) ∈ gapInventory A := by simp [gapInventory]
  rw [weightedModEnergy_eq_signedGapSum A w m (gapInventory A) ?_]
  · let F := fun h : ℤ => if (m : ℤ) ∣ h then (weightedSignedGap A w h)^2 else 0
    change (∑ h ∈ gapInventory A, F h) =
      (∑ h ∈ (gapInventory A).erase 0, F h) + (∑ n ∈ A, w n ^ 2)^2
    rw [← Finset.sum_erase_add _ F h0]
    simp [F, weightedSignedGap_zero]
  · intro p hp
    exact mem_insert_of_mem (mem_image_of_mem signedGap hp)

/-- Nonzero-gap version of the finite projection, with its exact diagonal cost.
This holds for every positive multiplier `P`; primality is not needed. -/
theorem weightedNonzeroModEnergy_le_mul_add_diag
    (A : Finset ℕ) (w : ℕ → ℝ) (D P : ℕ) (hP : 0 < P) :
    weightedNonzeroModEnergy A w D ≤
      (P : ℝ) * weightedNonzeroModEnergy A w (D*P) +
        ((P : ℝ) - 1) * (∑ n ∈ A, w n ^ 2)^2 := by
  have h := weightedModEnergy_le_mul A w D P hP
  simp only [weightedModEnergy_eq_nonzero_add_diag] at h
  calc
    _ ≤ (P : ℝ) *
        (weightedNonzeroModEnergy A w (D*P) + (∑ n ∈ A, w n ^ 2)^2) -
          (∑ n ∈ A, w n ^ 2)^2 := (le_sub_iff_add_le).mpr h
    _ = _ := by ring

/-- The same inequality after division by the common positive normalization.
A preselected unit condition can be enforced by filtering `A` before applying this theorem. -/
theorem weightedNonzeroModEnergy_div_le
    (A : Finset ℕ) (w : ℕ → ℝ) (D P : ℕ) (hP : 0 < P)
    (K : ℝ) (hK : 0 < K) :
    weightedNonzeroModEnergy A w D / K ≤
      (P : ℝ) * (weightedNonzeroModEnergy A w (D*P) / K) +
        ((P : ℝ) - 1) * ((∑ n ∈ A, w n ^ 2)^2 / K) := by
  calc
    _ ≤ ((P : ℝ) * weightedNonzeroModEnergy A w (D*P) +
        ((P : ℝ) - 1) * (∑ n ∈ A, w n ^ 2)^2) / K :=
      div_le_div_of_nonneg_right (weightedNonzeroModEnergy_le_mul_add_diag A w D P hP) hK.le
    _ = _ := by ring

end GoldbachResearch.SmoothEnergy



