# A05 — one genuine first prime carries supercritical multi-carry row support

**Status.** This converts A01's normalized colored-energy lower into exactly
the multi-carry support quantity isolated by A09.  The unrestricted scalar
eighth remains open.

Work after A01's same-row / large-row pruning and A05's shared-root pruning,
so the surviving normalized energy still satisfies
[
oxed{
sum_{p,t}W_p(t)^2
ge
n^{1+delta/2-o(1)}.
}
	ag{1}
]

For each first prime (p) and nonzero exact carry (t), let
[
R_p(t)
=
#{g:C_{p,g}(t)>0}
]
be the number of active medium/small score rows.

A01's row theorem gives
[
rac{C_{p,g}(t)}{N_{p,g}}
le D,
qquad
D=M^{o(1)}.
	ag{2}
]
Hence
[
W_p(t)
=
rac1{n^2}
sum_grac{C_{p,g}(t)}{N_{p,g}}
le
rac{D}{n^2}R_p(t),
]
so
[
oxed{
R_p(t)
ge
D^{-1}n^2W_p(t).
}
	ag{3}
]

## 1. Global active-row square support

Square (3) and sum over the genuine first-prime colors and exact nonzero
carries:
[
egin{aligned}
sum_{p,t}R_p(t)^2
&ge
D^{-2}n^4
sum_{p,t}W_p(t)^2\
&ge
oxed{
n^{5+delta/2-o(1)}
}.
end{aligned}
	ag{4}
]

Thus the fixed-ratio residual is not merely one superlinear active-row cell.
It forces a supercritical **multi-carry active-row incidence mass**.

## 2. One real first prime is already supercritical

The first-prime band lies below polynomial height and, at critical scale,
contains at most
[
n^{2+o(1)}
]
possible primes.  Therefore (4) implies that one genuine first prime
(p_ast) satisfies
[
oxed{
mathcal I(p_ast)
:=
sum_{t
e0}R_{p_ast}(t)^2
ge
n^{3+delta/2-o(1)}.
}
	ag{5}
]

This is exactly the support quantity isolated independently in A09:
[
mathcal I(p)
=
sum_tR_p(t)^2
=
sum_{g,h}|D_gcap D_h|,
	ag{6}
]
where (D_g) is the set of exact nonzero score differences realized inside
row (g).

A physical theorem of the sharp form
[
oxed{
mathcal I(p)ll n^{3+o(1)}
}
	ag{7}
]
for every good first prime would therefore close the entire fixed-ratio
normalized zero-mode branch.

## 3. Why this is the correct sharp scale

A08's abstract two-point row extremizer shows that (7) cannot follow from
row sizes plus pairwise mutual-Sidon/Hilbert information alone.

Conversely, A08's genuine critical-height affine family has sharp linear
pointwise active-row support but its complete physical zero-mode scan is one
full factor below the bad threshold.  Its architecture has only one
synchronous nonzero exact carry up to sign and bounded support at the other
carries.

Thus (5) captures exactly what that sharp local model still cannot do:
maintain **supercritical row support simultaneously across many exact
integer carries at one reused prime**.

## 4. Relation to the single-cell A05 reductions

The earlier canonical cell
[
R_{p_0}(t_0)ge n^{1+delta/2-o(1)}
]
is a consequence of the same normalized excess, but (5) is stronger in a
different direction.

It permits the adversary to keep every individual carry at the sharp linear
scale
[
R_p(t)asymp n
]
only if it does so on at least
[
n^{1+delta/2-o(1)}
]
different exact carries for the same prime.

Therefore any proof may split into:

* a superlinear individual carry, handled by the A05 canonical-cell
  machinery; or
* many near-linear carries at one prime, which is the genuinely new
  multirow polynomial-provenance regime.

## 5. Lai--Wu compatibility

A05's colored Lai--Wu upgrade gives
[
sum_{p,t,h}m_{p,t,h}^2
ll n^{5-ho+o(1)},
qquad
ho=1/23750.
]
Hence the prime (p_ast) in (5) cannot realize its multi-carry excess by
repeated concentration in a tiny ordinary-defect menu on every heavy carry:
low-(mathsf H(p,t)) cells are already power-negligible in normalized
energy.

This adds fixed-power ordinary-defect dispersion to the one-prime
multi-carry problem, but does not by itself prove (7).

## 6. Next exact target

Work at the single prime (p_ast) from (5).

The required theorem is now completely explicit:

> for the true cubic chord rows on one cleaned physical root set
> (A_{p_ast}), bound
> [
> sum_{t
e0}
> #{g:C_g(t)>0}^2
> ll n^{3+o(1)}.
> ]

This theorem is linear-scale sharp pointwise, compatible with A08.17, and
uses exactly the multi-carry provenance absent from A08's abstract
extremizer.
