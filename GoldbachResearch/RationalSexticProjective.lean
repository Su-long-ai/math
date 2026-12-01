import Mathlib.Data.ZMod.Basic

namespace GoldbachResearch
namespace RationalSexticProjective

/-- The homogenization of the degree-eight rational sextic eliminant factor. -/
def eliminant8 {R : Type*} [CommRing R] (x y : R) : R :=
  1215 * x ^ 8 - 7020 * x ^ 6 * y ^ 2 - 486 * x ^ 4 * y ^ 4 -
    108 * x ^ 2 * y ^ 6 - y ^ 8

/-- The homogenization of the degree-forty rational sextic eliminant factor.
All coefficients are the original integers, not pre-reduced residues. -/
def eliminant40 {R : Type*} [CommRing R] (x y : R) : R :=
  1937102445 * x ^ 40
    + 49232694240 * x ^ 38 * y ^ 2
    + 67904654913162 * x ^ 36 * y ^ 4
    + 4210896257671176 * x ^ 34 * y ^ 6
    + 84551472638322741 * x ^ 32 * y ^ 8
    + 741074001929205696 * x ^ 30 * y ^ 10
    + 2961195693716343384 * x ^ 28 * y ^ 12
    + 5196578341126068576 * x ^ 26 * y ^ 14
    + 24790837040715768858 * x ^ 24 * y ^ 16
    + 112362544949272511232 * x ^ 22 * y ^ 18
    - 50421415320011789476 * x ^ 20 * y ^ 20
    + 759614381634072650416 * x ^ 18 * y ^ 22
    + 273136950496044456914 * x ^ 16 * y ^ 24
    - 25514437453849045696 * x ^ 14 * y ^ 26
    - 3761282618894397672 * x ^ 12 * y ^ 28
    - 530378323096054176 * x ^ 10 * y ^ 30
    - 44872126615838439 * x ^ 8 * y ^ 32
    + 74897325764640 * x ^ 6 * y ^ 34
    + 15063722762922 * x ^ 4 * y ^ 36
    - 131126853240 * x ^ 2 * y ^ 38
    + 146967129 * y ^ 40

/-- Neither homogenized eliminant factor vanishes at a projective point
over the field with seven elements. This is only the finite obstruction,
not characteristic-zero ideal membership of the product. -/
theorem no_projective_root_mod7 :
    ∀ x y : ZMod 7, x ≠ 0 ∨ y ≠ 0 →
      eliminant8 x y ≠ 0 ∧ eliminant40 x y ≠ 0 := by
  decide

end RationalSexticProjective
end GoldbachResearch
