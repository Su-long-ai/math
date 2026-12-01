# A03 checkpoint 14 — weighted shared-root dichotomy and endpoint Fourier saving

## CLAIM

PROVED.

Let W=W_p(t) be the row-normalized positive mass at one exact selected
first-prime translation.

Low-W regime:

H_p(t) <= n^2 W,

so the existing harmonic Kloosterman error satisfies

Err(p,t) << sqrt(p) W^2.

At p=n^(2-o(1)), if W<=D/n with D=n^o(1), then

Err(p,t) << D^2/n^(1-o(1)).

High-W regime:

the weighted cross-row shared-root pair mass is

M_shared
>=
2W^2/n - O(DW/n^2),

hence M_shared >> W^2/n once W>>D/n.

After one slot-orientation pigeonhole, transfer the signed row-color
difference to a true endpoint score difference.  The resulting endpoint
kernel K(a,b) obeys

K(a,b)<=D^2/n^3,

and, by injectivity of P(A) mod p,

K_d<=D^2/n^2

for each score-difference residue d.

Therefore its Fourier transform satisfies

sum_gamma |F(gamma)|^2
<=
p D^2 M0/n^2,

with M0>>W^2/n.

At p~n^2 the total gamma-energy is only n^o(1) times M0.

## IMPACT

The false pointwise harmonic-row theorem is no longer needed.

There is a clean dichotomy:
- small W: old error already small;
- large W: shared-root extraction converts cross-row color coherence into a
  physical endpoint Fourier operator with sharp L2 control.

## FILES

- notes/a03-weighted-shared-root-fourier.md
- this checkpoint

## NEXT

Combine the endpoint Fourier energy with A01's exact rowwise dual-hyperbola
gamma-average. The only remaining risk is one normalization factor in the
Cauchy coupling.
