module

public import Mathlib.Analysis.SpecialFunctions.Pow.Real
public import Mathlib.Data.Nat.PrimeFin
public import Mathlib.Data.Finset.Prod
public import Mathlib.Order.Interval.Finset.Nat
public import Mathlib.Algebra.Order.BigOperators.Ring.Finset

@[expose] public section

/-!
The literal S01 energy, and a primitive positive-gap comparison stock.
The smooth cutoff in `stock X` is fixed by X even when a divisor is removed.
-/

noncomputable section

namespace GoldbachResearch.SmoothEnergy

open Finset

/-- The prime condition in the frozen upstream statement. -/
def Smooth (X n : ℕ) : Prop :=
  ∀ q ∈ n.primeFactors, (q : ℝ) ^ (2 : ℕ) ≤ (Real.log (X : ℝ)) ^ (3 : ℕ)

/-- The original even dyadic stock. -/
def dyadic (X : ℕ) : Finset ℕ := by
  classical
  exact (Ioc (X / 2) X).filter (fun n => Even n ∧ Smooth X n)

/-- The entire positive stock, retaining the same cutoff. -/
def stock (X : ℕ) : Finset ℕ := by
  classical
  exact (Ioc 0 X).filter (Smooth X)

def addRep (A : Finset ℕ) (k : ℕ) : ℕ :=
  ((A.product A).filter (fun ab => ab.1 + ab.2 = k)).card

def energy (X : ℕ) (A : Finset ℕ) : ℕ :=
  ∑ k ∈ range (2 * X + 1), (addRep A k) ^ 2

def gapPairs (A : Finset ℕ) (k : ℕ) : Finset (ℕ × ℕ) :=
  (A.product A).filter (fun ab => ab.1 = ab.2 + k)

def gapRep (A : Finset ℕ) (k : ℕ) : ℕ :=
  (gapPairs A k).card

/-- The one-variable normalization at a real exponent s. -/
def mass (X : ℕ) (s : ℝ) : ℝ :=
  ∑ n ∈ stock X, (n : ℝ) ^ (-s)

/-- Weights of pairs after both coordinates have been divided by the gcd. -/
def primitiveGap (X : ℕ) (s : ℝ) (k : ℕ) : ℝ :=
  ∑ ab ∈ (gapPairs (stock X) k).filter (fun ab => Nat.Coprime ab.1 ab.2),
    (ab.1 : ℝ) ^ (-(s / 2)) * (ab.2 : ℝ) ^ (-(s / 2))

def primitiveEnergy (X : ℕ) (s : ℝ) : ℝ :=
  ∑ k ∈ Ioc 0 X, (primitiveGap X s k) ^ 2

end GoldbachResearch.SmoothEnergy
