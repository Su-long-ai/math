# A01 Agent Log

Issue: https://github.com/Su-long-ai/math/issues/2

Branch: `research/a01-signed-dispersion`

Workstream: Signed dispersion with the first-prime mark

## CLAIM

**PROVED branch-local structural package; main theorem OPEN.**

1. Exact first-prime Type-II dictionary:
   [
   t=jq-j'q',qquad h_-=j-j',qquad jqequiv j'q'pmod p,
   ]
   with (j,j',q,q') all units at a good marked prime.
2. For (Delta=jq'-j'q),
   [
   jj'Delta=h_-(j+j')jq-j^2t,
   ]
   hence
   [
   Deltaequiv0pmod piff pmid (j-j')(j+j').
   ]
3. The cross-sign defect (h_+=j+j'=x-y+z-w) has the same (M^eta n^5) joint scalar collision budget as the ordinary defect.
4. Combining broadness in (h_-) and (h_+), the entire determinant-zero first-prime-marked branch is negligible on the retained fixed-ratio heavy family.
5. Retaining both actual pair gaps gives the stronger near-diagonal estimate
   [
   sum_{t,j,j'}m_{t,j,j'}^2ll M^eta n^4.
   ]
   Hence after deleting (o(n^4)) records, every surviving ((t,j,j')) cell has subpower multiplicity.

## IMPACT

The fixed-ratio residual can now be restricted to an essentially simple (n^{4-o(1)})-point Type-II family with:

- nonzero slope determinant modulo the real first-prime mark;
- broad support in both (j-j') and (j+j');
- subpower multiplicity in the integer cells ((t,j,j'));
- subpower local multiplicity in ((p,t,h_-,g,Delta)).

There is no remaining slope-degenerate reservoir to treat separately.

## PROOF / MECHANISM

For (P(X)=aX^3+bX^2+cX+d), define
[
Q_P(u,v)=rac{P(u)-P(v)}{u-v}
=a(u^2+uv+v^2)+b(u+v)+c.
]
Then each pair score is gap times cofactor.

The determinant identity is elementary algebra.  The cross-sign collision budget comes from
[
|F(alpha,eta)|^2|F(alpha,-eta)|^2
]
and Cauchy against the existing two-phase eighth bound.

The stronger pair-gap collision budget comes from
[
mathcal R(alpha,eta,gamma)
=
|F(alpha,eta)|^2|F(alpha,-gamma)|^2,
]
followed, for each (alpha), by
[
left(int|F|^4detaight)^2
le
left(int|F|^2detaight)
left(int|F|^6detaight)
=
nint|F|^6deta.
]

## EXPONENT LEDGER

Fixed-ratio heavy branch:

- retained marked mass: (n^{4-o(1)});
- heavy marked level threshold: (n^{1+delta/2-o(1)});
- effective (h_-)-support: (n^{delta/2-o(1)});
- effective (h_+)-support: (n^{delta/2-o(1)});
- determinant-zero relative mass: (n^{-delta/4+o(1)});
- pair-gap collision energy: (M^eta n^4);
- surviving ((t,j,j'))-cell multiplicity: (n^{o(1)});
- surviving distinct ((t,j,j')) cells: (n^{4-o(1)}).

Shrinking amplitude (lambdage n^{-sigma}):

- first-prime scale (pasymplambda^4n^2/D);
- (M/ple n^{4sigma+o(1)});
- determinant-zero relative mass:
  [
  n^{2sigma-delta/4+o(1)};
  ]
- therefore negligible for (sigma<delta/8), including the sample (sigmaledelta/16) band.

## OBSTRUCTIONS / FAILED CANDIDATES

The first intermediate checkpoint left an anti-parallel branch (j+j'equiv0pmod p).  That was not a genuine terminal obstruction: introducing the cross-sign defect (h_+=j+j') gives a second (M^eta n^5) collision budget and removes it together with the (pmid h_-) branch.

What remains is **not** local multiplicity.  The unresolved issue is coherent signed alignment when the near-injective gap-pair labels are forgotten and summed back into the scalar Fourier frequency.  Taking absolute values over (g), (Delta), or the gap cells would lose the needed power.

## DURABLE FILES

- `notes/a01-first-prime-typeii-dictionary.md`
- `notes/a01-cross-sign-defect-dispersion.md`
- `notes/a01-pair-gap-collision-budget.md`
- `experiments/a01_typeii_dictionary_checks.py`
- `experiments/a01_cross_sign_defect_checks.py`
- `experiments/a01_pair_gap_checks.py`
- `checkpoints/a01-first-prime-typeii-dictionary.md`
- `checkpoints/a01-determinant-zero-eliminated.md`
- `checkpoints/a01-pair-gap-collision-budget.md`
- `.github/workflows/a01-typeii-smoke.yml`

## NEXT

Exploit the **row normalization of the actual first-prime conditional walk** before absolute values.

The highest-yield target is a vector/signed dispersion inequality for the nonzero-slope, almost-injective ((t,j,j')) family that keeps the common pair-score residue (g) long enough to gain across rows, rather than bounding each row separately.
