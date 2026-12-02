# All balanced recuts can fail exact Fricke denominator transport

The [exact transport cut](support-fricke-denominator-transport.md)
is not made unconditional by trying every balanced two-plus/two-minus
recut of the same true eight-root scalar collision. There are positive
integer pure-cube collisions of unbounded height where **every** such
recut has incompatible off-score denominator supports in both
directions. The examples can also carry the original two genuine
prime score axes, the full frozen root predicates, and a third
prime giving a common generating modular Fricke orbit. They do not
give original power excess or contradict the target moment.

## 1. A fixed affine eight-root identity

For \(s>0\), take the plus/minus arrays
\[
\begin{array}{ll}
 P(s)=(162+s,\ 28+s,\ 336+12s,\ 44+12s),\\
 N(s)=(108+9s,\ 2+9s,\ 340+10s,\ 120+10s).
\end{array}
\]
They are positive and all eight distinct for all sufficiently
large \(s\). The two exact sums of four cubes agree as polynomials
in \(s\). This can be checked by representing the two pairs
on each side as center plus/minus a constant gap: their centers
are \(95+s,190+12s;55+9s,230+10s\), and the four half gaps
are \(67,146;53,110\), respectively. Use
\((x+u)^3+(x-u)^3=2x^3+6xu^2\) and compare the four coefficients.
The total ordinary defect is \(-12s\).

## 2. Every recut has two independently forced denominator primes

Choose two \(P\)'s and two \(N\)'s for the first true block;
write its signed cube defect \(t(s)\) and its ordinary
defect \(h_1=a+bs\). The remaining true block is oriented
in reverse and has the *same literal* score \(t(s)\) and
ordinary defect \(h_2=a+(b+12)s\).
At \(s=0\) the six pair sums on \(P\) are
\((190,498,206,364,72,380)\), and on \(N\)
\((110,448,228,342,122,460)\), in lexicographic index
order. Thus all the \(a\)'s are nonzero. The slopes
\(b,b+12\) are nonzero by the four centers' slopes.

For the homogeneous cubic
\(\mathcal T(X,Y)=Y^3 t(X/Y)\), neither
\(\mathcal T(-a,b)\) nor \(\mathcal T(-a,b+12)\) vanishes.
Here is one finite certificate: for the rows and columns
indexed by the pair-sum orders just listed, the products
\(\mathcal T(-a,b)\mathcal T(-a,b+12)\bmod53\) are
\[
\begin{pmatrix}
44&5&47&5&47&6\\
26&17&14&17&14&22\\
42&16&39&16&39&32\\
32&39&16&39&16&42\\
22&14&17&14&17&26\\
6&47&5&47&5&44
\end{pmatrix}.
\]
All of \(a,b,b+12\) are also nonzero modulo \(53\).
This is not a congruence assertion about the eventual large
physical \(s\), only a certificate that the finite constants
used below are nonzero.

Assign each ordered recut two fresh primes \(\ell_1,\ell_2>3\)
avoiding the above finite nonzero constants. They can all be
distinct and avoid any fixed additional prime list. At \(\ell_1\)
enforce \(s=-a/b\), and at \(\ell_2\) enforce
\(s=-a/(b+12)\). At the first prime \(h_1=0\bmod\ell_1\),
while \(h_2=12s\ne0\bmod\ell_1\) and \(t\) is a unit.
At the second prime reverse the roles. All finite congruences
are simultaneous by CRT, and the resulting progression
contains arbitrarily large positive \(s\). In particular all
36 ordered balanced recuts have \(t,h_1,h_2\ne0\)
and incomparable prime supports after removing \(6t\).
By the [free-word pole formula](support-fricke-all-free-word-traces.md),
this rejects any shared off-\(6t\) denominator, or rational
trace equality even up to an integer, for arbitrary nonidentity
free words of either recut block. It also guarantees that
neither block of any recut has \(h\mid4t\).
It does not reject a transport hypothesis if an independent
prefix legitimately supplies an extra \(D\) that already
contains these otherwise hidden primes.

## 3. Original marked atoms and the modular-only route

Index both arrays from zero. Use actual oriented score chords
\(a_0=(P_0,N_0), b_0=(N_2,P_1), c_0=(N_1,P_2),
d_0=(P_3,N_3)\). The two literal axes are
\(t=a_0-b_0=c_0-d_0,\ u=a_0-c_0=b_0-d_0\), specifically
\[
 t=-36290232-3701844s-127674s^2-1727s^3,\qquad
 u=40924864+3827952s+118908s^2+271s^3 .
\]
Choose the auxiliary 72 certificate primes away from \(503,509,31,37\).
The further congruences \(s\equiv170\bmod503,\ 387\bmod509\)
give independent native \(p=503\mid t,\ q=509\mid u\)
with all eight raw, signed-score, and derivative residues
in their valid nonzero/distinct sets and the two native rows
nonzero/distinct. The matched native gaps, squared gaps, and
pair sums are different at their own primes.
The congruences \(s\equiv1\bmod31,\ 0\bmod37\) respectively
rule out every same-side positive and negative triple sum as
a cube. All opposite ordinary, squared, and cubic pair sums
are distinct for large \(s\) (none of their pair-difference
polynomials vanish identically).

For a large independent prime \(r\) also impose \(r\mid s\).
Now the two native Fricke points reduce to the fixed points
from \(s=0\), of common unit ordinary defect \(h_0=-258\)
and common residue fibre. Their first traces in Chen's sign
and scale are \(638/129,502/129\), fixed nonintegral rationals;
the other coordinates are nonzero. For all sufficiently large
\(r\) both are generating points of a nonsingular parameter:
exclude the finite exceptional roots using
[Chen, Lemma 7.2](https://arxiv.org/pdf/2610.16407)
and use his Corollary 1.4 for the common orbit.
Nevertheless over \(\mathbb Q\) the fixed \(s=0\) points
cannot be Fricke-related: they are not reorderings and
\(43\mid h_0,\ 43\nmid t(0)\). The word-height argument
in [the earlier obstruction](support-fricke-denominator-transport.md#4-even-the-shortest-modular-connecting-word-is-genuinely-long)
therefore makes the shortest connecting modular word
\(\gg\log r\) for a density-one set of third primes.
CRT with fixed two score primes gives \(s=O(r)\).
Alternatively \(t,u\) are irreducible mod \(43\), and the
finite score-rejection factors are nonproportional to the
respective axis cubics. The same fixed-field Chebotarev
argument as in the earlier obstruction gives independent
\(p,q,r\) all \(\gg M^{1/3}\) and unbounded, without claiming
that both score primes can be simultaneously comparable to \(M\).

The [exact BigInt regression](../experiments/check_support_fricke_all_recut_obstruction.js)
checks all 36 real recuts and both exclusive outside-score
primes for each, the genuine p/q/r predicates and full frozen
pairs/triples, and the actual modular Fricke connection for
\(r=563\) by shortest-path search on the indicated generators.
This is a pointwise counterexample to unrestricted recutting
and modular-to-global inference, not to the high-excess
weighted supplier or the eighth-moment estimate.
