# Checkpoint: a bad fixed level forces rooted-colored genuine long cycles

**A07 status: PROVED structural reduction; generic fixed-level target remains OPEN.**

Specialize the repository's endpoint-disjoint cycle transfer to one fixed
nonzero level
[
	au=f(u_1)-f(u_2)-f(u_3)+f(u_4).
]

Reorder records as
[
(x,y,c,d)=(u_1,u_2,u_4,u_3),
]
and attach the A07 edge colors
[
h=x-y-d+c,qquad
A=(x-y)(c-d),qquad
B=(x-d)(c-y).
]

The rooted A07 theorem gives (M^{o(1)}) incident-edge multiplicity for a
fixed value of each of (h,A,B) at either graph endpoint.  Together with
the original subpower bounds for complementary label components (c,d),
a greedy thinning makes
[
c,d,h,A,B
]
simultaneous proper edge colors at only subpower cost.

The existing Janzer conflict-cycle extraction therefore applies with these
extra colors.  For every fixed (kge2), if
[
mge C_{k,
u}M^
u n^{1+1/k},
]
then the level contains
[
oxed{
Z^{hAB}_{k,	au}
gg_{k,
u}
left(rac{M^{-
u}m}{n}ight)^{2k}
}
]
ordered genuine (2k)-cycles such that:

- all (6k) physical roots are pairwise distinct;
- all (2k) edge values of (h) are pairwise distinct;
- all (2k) edge values of (A) are pairwise distinct;
- all (2k) edge values of (B) are pairwise distinct.

Thus if (Masymp n^2) and
[
mge n^{1+delta},
]
choose fixed (k) with (1/k<delta); then
[
Z^{hAB}_{k,	au}ge n^{2kdelta-o(1)}.
]

Every cycle also retains the exact parity-string transition identities
[
f(x_{i+1})-f(x_i)
=
[f(c_{2i-1})-f(d_{2i-1})]
-
[f(c_{2i})-f(d_{2i})]
]
and the resulting alternating score balance.

This removes the A05 single-star obstruction from the live counterexample
normal form: fixed-power excess forces many bounded-length cycles with both
root and rooted-arithmetic separation.

Proof:
`notes/a07-fixed-level-colored-cycle-amplification.md`.

**NEXT:** derive an arithmetic upper specifically for these rooted-colored
cycles, using the transition identities together with distinct
(h,A,B); counting arbitrary alternating label identities is too weak.
