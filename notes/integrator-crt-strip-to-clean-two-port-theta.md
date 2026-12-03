# Integrator checkpoint — a root-private CRT strip forces a complete clean two-port theta reservoir

**Status: PROVED constant-loss bridge from one synchronized CRT heavy strip to clean common-boundary two-port words. Scalar eighth remains OPEN at the spectral/holonomy distribution on this reservoir.**

Let
[
mathcal B={R_1,ldots,R_K}
]
be one root-private synchronized strip supplied by
`notes/integrator-zero-curl-heavy-strip-inverse.md`.

Thus:

- all (R_j) are genuine four-root records at one fixed nonzero exact
  (q)-native level (h);
- their original (q)-rows are distinct (the CRT column residues);
- any two different records in (mathcal B) have disjoint physical roots;
- (Kge n^{delta-o(1)}) on the fixed-power excess branch.

Apply the two-port construction of
`checkpoints/c02-weighted-port-split-b04-walks.md`
with the genuine first prime now equal to (q) and exact level (h).

Then there exists a deterministic port assignment on this book such that the
resulting two-port walk family contains
[
oxed{Omega(K^3)}
]
clean length-two walks and, more importantly, its off-diagonal
common-boundary family contains
[
oxed{Omega(K^4)}
]
clean four-edge words.

After dyadic refinement of the genuine (q)-row populations
(N_{g(R)}asymp G), the same statement is weighted:
[
oxed{
Theta_{mathcal B}
gg
K^4G^{-8}
}
	ag{1}
]
up to (M^{o(1)}) and fixed role constants, where every word retains the
original reciprocal-row factors.

The bridge is stronger than the generic (n^2)-boundary Cauchy
amplification: it uses the fact that for a fixed ordered pair of **outer
records** ((s,u)), all possible graph boundary pairs lie among at most
(4cdot4=16) literal root pairs, while the center can vary through
(asymp K) independent book leaves.

No auxiliary Fourier projector, character, random port split, or new exact-level slice is used.

---

## 1. Every pair of leaves is a valid Cartesian atom

Fix distinct
[
r,sinmathcal B.
]

They lie at the same exact nonzero level (h), in distinct (q)-rows, and
are endpoint-disjoint because the whole book is root-private.

Hence ((r,s)) is a valid endpoint-disjoint Cartesian atom in the
fixed-((q,h)) record graph.

For every center (r) and every outer neighbor (s), C02 checkpoint 23
provides two deterministic admissible crossed records
[
e_1(r,s),qquad e_2(r,s)
]
after the fixed finite role choice.

The construction of (e_i(r,s)) uses one outer positive-negative chord
[
d_i(r,s)=(u_i,v_i)
]
selected from the physical roots of (s). In particular the graph boundary
root
[
u_i(r,s)
]
is literally one of the four roots of (s).

---

## 2. Canonical two-port orientation on every ordered triple

For each ordered triple of distinct leaves
\[
(s,r,u)
\]
use port 1 for the first outer record and port 2 for the second:
\[
W_r(s,u)
=
u_1(r,s)\longrightarrow x(r)\longrightarrow u_2(r,u).
\tag{2}
\]

This is legitimate because C02 checkpoint 23 constructs the admissible
crossed edge \(e_i(r,s)\) **separately for each port**
\(i\in\{1,2\}\).  Its random neighbour split was needed only to retain a
constant fraction of an earlier cross-code weighted wedge family.  On the
present complete root-private book, every ordered triple is already a valid
same-level endpoint-disjoint wedge, so no exclusivity assignment is needed.

Thus
\[
\boxed{
|\mathscr W_{\mathcal B}|
=
K(K-1)(K-2)
=
\Theta(K^3).
}
\tag{3}
\]

Each ordered wedge is mapped once under this fixed convention and keeps its
original reciprocal-row weight.

---

## 3. Fixed outer pair has only sixteen possible ordered boundaries

Fix distinct outer records
[
s,uinmathcal B.
]

Let the center (r) vary over
[
mathcal Bsetminus{s,u}.
]

The left boundary
[
a_r=u_1(r,s)
]
is a physical root of (s), so it has at most four possible values.

The right boundary
[
b_r=u_2(r,u)
]
is a physical root of (u), so it also has at most four possible values.

Hence the predetermined boundary map
[
rlongmapsto eta_r(s,u):=(a_r,b_r)
]
takes at most
[
oxed{16}
	ag{5}
]
values, regardless of (K).

Let (n_eta) be the number of eligible centers (r) with boundary
(eta). Then
[
sum_eta n_eta=K-2,
]
and Cauchy gives
[
sum_eta n_eta(n_eta-1)
ge
rac{(K-2)^2}{16}-(K-2).
	ag{6}
]

---

## 4. Expected common-boundary pairs

For two distinct centers (r,r') with the same predetermined boundary
[
eta_r(s,u)=eta_{r'}(s,u),
]
the two retention events
[
chi_r(s)=1, chi_r(u)=2,
qquad
chi_{r'}(s)=1, chi_{r'}(u)=2
]
are independent and have joint probability
[
rac1{16}.
]

Therefore for this fixed ordered outer pair,
[
mathbb E,Theta(s,u)
ge
rac1{16}
left(
rac{(K-2)^2}{16}-(K-2)
ight).
	ag{7}
]

Sum over the (K(K-1)) ordered choices of ((s,u)):
[
oxed{
mathbb E,Theta_{mathcal B}
ge
rac{K(K-1)}{16}
left(
rac{(K-2)^2}{16}-(K-2)
ight).
}
	ag{8}
]

For (K	oinfty),
[
mathbb E,Theta_{mathcal B}
ge
left(rac1{256}+o(1)ight)K^4.
]

Hence some deterministic port assignment satisfies
[
oxed{
Theta_{mathcal B}gg K^4.
}
	ag{9}
]

---

## 5. Every counted word is physically clean

A term in (9) uses four distinct book leaves
[
s, u, r, r'.
]

The two walks have the same intended ordered graph boundary
[
(a,b)
]
chosen from roots of (s) and (u).

Their internal graph roots lie in the distinct center records (r,r').

Because the book is globally root-private:

- (a
e b);
- both internal graph roots differ from (a,b);
- the two internal graph roots differ from each other;
- no companion root of one crossed transition can equal an unintended root
  of another record.

Thus the closed word
[
a	o x(r)	o b	o x(r')	o a
]
is a genuine clean common-boundary four-edge B04/B09 word.

The same fixed original exact level is
[
h
]
for all four underlying records, so the complete word stays inside one
legitimate fixed-((q,h)) two-port state.

No rooted-conflict or shared-root branch remains inside this extracted
reservoir.

---

## 6. Weighted dyadic version

Refine the book by the genuine q-row population of each leaf.

There are only (O(log n)) dyadic classes, so one may retain a subbook
of size
[
K'=K,n^{-o(1)}
]
with
[
N_{g(R)}asymp G.
]

For one retained walk with center (r) and outers (s,u), the exact
C02/C04 reciprocal-row weight is
[
omega(W)
=
rac1{N_{g(r)}^2N_{g(s)}N_{g(u)}}
asymp G^{-4}.
	ag{10}
]

A common-boundary pair of walks therefore has product weight
[
asymp G^{-8}.
]

Applying (9) to the dyadic subbook gives
[
oxed{
Theta_{mathcal B}^{m wt}
gg
(K')^4G^{-8}
=
K^4G^{-8}n^{-o(1)}.
}
	ag{11}
]

This is the original physical weight; no crossed-row population replaces it.

---

## 7. Exact relation to existing two-port machinery

The words in (9) are exactly of the physical type used by:

- `checkpoints/c01-weighted-common-boundary-amplification.md`;
- `checkpoints/c02-two-port-joint-holonomy-closing-fibre.md`;
- `notes/c04-character-retained-two-port-hs.md`;
- `checkpoints/c08-joint-collision-two-port-schatten-factorization.md`.

So the CRT heavy-strip route and the older two-port route now meet on the
**same carrier**, with no additional path/gluing theorem and no endpoint
conflict loss.

What is *not* automatic is the spectral selector:

- zero integer curl / same exact (h) does not imply zero B04 word voltage;
- it does not imply B09 multiplicative holonomy (1);
- the original transverse (p)-native character is already known to become
  a vertex gauge after the q-transpose.

Therefore (9) is a positive common-boundary lower, not yet a
character-retained lower.

---

## 8. New strict frontier on this carrier

The arbitrary CRT matrix and root-conflict problems are gone.

On a polynomial root-private strip the remaining question is now exactly:

> how are the genuine two-port relative labels
> [
> (H,
u)
> ]
> distributed on the (Omega(K^4)) clean common-boundary words generated by
> the complete book?

Two outcomes can close the route:

1. **spectral concentration:** a power fraction of the positive reservoir is
   forced into a legitimately existing ((H,
u)) cell / physical
   frequency, where the integrated two-port closing and Schatten bounds
   apply;
2. **spectral delocalization:** prove a weighted global collision bound for
   the relative-label distribution which is strong enough, after summing the
   many heavy strips, to contradict the original
   (n^{3+delta-o(1)}) zero-curl supply.

A generic one-port Sidon theorem is insufficient; the needed statement is
for the synchronized four-record reservoir above.

This checkpoint supplies the missing lossless carrier bridge and isolates
the spectral distribution as the next obstruction.
