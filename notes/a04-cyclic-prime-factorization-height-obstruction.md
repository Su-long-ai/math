# A04: cyclic first-prime factorization obstruction at noncritical height

Status: **PROVED abstract obstruction / critical-height discriminator.**

This note tests the current A01/A04 endpoint at the level of the shared-root
colored graph.  It shows that essentially every graph-theoretic feature now
forced by the heavy branch can coexist with the bad normalized colored
energy if one allows the pair-score height to become exponential.

Therefore a final A04 closure cannot come from graph density, fixed-level
almost-matchings, rich common-neighbor fans, phase alignment, or the
near-injective prime-triple code alone.  The critical arithmetic height
(M\asymp n^2) must enter quantitatively.

## 1. Parameters

Let (m\to\infty), put
[
K=\lceil 10\log m\rceil,
\qquad
N=mK.
]
Thus
[
m=N^{1-o(1)},\qquad K=N^{o(1)}.
]

By the prime number theorem, for all sufficiently large (m) one may choose
(m) distinct primes
[
q_0,\dots,q_{m-1}\in[N,2N].
]
Set
[
L=\prod_{r=0}^{m-1}q_r.
]

Think of (N=n^2), so the two pair-vertex classes have the correct
critical size (n^2).

## 2. Complete shared-root graph with exact difference colors

Take outer vertices
[
U_i,\quad 0\le i<N,
]
and inner vertices
[
V_j,\quad 0\le j<N.
]
Give them exact pair-score potentials
[
T(U_i)=Li,
\qquad
T(V_j)=Lj.
]

Delete only the diagonal edges (i=j).  The surviving graph is
[
K_{N,N}\setminus M
]
for one perfect matching (M), hence has
[
N^2-N=N^{2-o(1)}
]
edges and every fixed outer triple has (N-O(1)) common neighbors.

For an edge ((i,j)), define its cyclic matching color
[
c(i,j)=i-j\pmod N
\in\{0,1,\dots,N-1\}.
]
Since the diagonal is removed, (c\ne0).

Assign the genuine-prime surrogate
[
p(i,j)=q_{,c(i,j)\bmod m}.
]

Because (N=mK), reduction modulo (N) does not disturb the residue modulo
(m):
[
c(i,j)\bmod m=(i-j)\bmod m.
]

The exact scalar color is
[
t(i,j)=T(U_i)-T(V_j)=L(i-j).
]
Since every (q_r\mid L),
[
oxed{p(i,j)\mid t(i,j)}
]
on every edge.

Thus the model has an honest exact difference-potential coloring together
with a large-prime divisor attached to every edge.

## 3. Every fixed exact level is a matching

For one nonzero integer difference
[
d=i-j\in\{-(N-1),\dots,N-1\},
]
the edge set
[
t=Ld
]
is a partial matching: every outer and inner vertex appears at most once.

Hence fixed-(t) shared endpoints are completely absent.

This is the sharp abstract version of the A02 observation that a true
fixed-(t) physical record graph is almost matching-like after the binary
pair-score fibre bound.

## 4. Each prime layer is only baseline-dense

For (r\ne0), exactly (K) cyclic matching colors satisfy
[
c\equiv r\pmod m.
]
For (r=0), there are (K-1) nonzero colors after deleting (c=0).

Let
[
k_r=
\begin{cases}
K-1,&r=0,\\
K,&r\ne0.
\end{cases}
]
The (q_r)-layer contains exactly
[
Nk_r=N^{1+o(1)}
]
edges.

This is the correct one-prime baseline scale: one color is never forced to
be genuinely dense in the full (N\times N) graph.

## 5. Normalize each first-prime layer to unit mass

Give every edge in the (q_r)-layer the positive weight
[
\lambda_{ij}=\frac1{Nk_r}.
]
Then
[
\sum_{(i,j):p(i,j)=q_r}\lambda_{ij}=1
]
for every prime (q_r), while
[
\lambda_{ij}\le \frac1N.
]

With (N=n^2), this matches the genuine first-prime atom cap
(n^{-2}), up to the harmless extra factor (K^{-1}).

The total mass over all prime layers is
[
m=N/K=N^{1-o(1)},
]
the same polynomial scale as the true aggregate (n^{2-o(1)}=N^{1-o(1)}).

All weights are positive, so there is perfect phase alignment.

## 6. The normalized colored energy is too large by a full power

Fix one nonzero cyclic color (c\).
Its (N) matching edges split between exactly two exact integer levels:
[
t=Lc
]
on (N-c) edges and
[
t=L(c-N)
]
on (c) edges.

If (c\equiv r\pmod m), their weighted masses are
[
\frac{N-c}{Nk_r},
\qquad
\frac{c}{Nk_r}.
]
Therefore that one cyclic color contributes
[
\frac{(N-c)^2+c^2}{N^2k_r^2}
\ge
\frac1{2k_r^2}
]
to
[
\sum_t W_{q_r}(t)^2.
]

Summing over the (k_r) colors of one prime gives
[
\sum_tW_{q_r}(t)^2
\ge
\frac1{2k_r}.
]
Hence
[
oxed{
\sum_{r,t}W_{q_r}(t)^2
\ge
\frac{m}{2K}
=
\frac{N}{2K^2}
=
N^{1-o(1)}.
}
]

But the actual normalized endpoint sought by A01 is
[
\sum_{p,t}W_p(t)^2\ll n^{1+o(1)}
=
N^{1/2+o(1)}.
]

Thus the abstract shared-root colored graph can miss the desired bound by
[
N^{1/2-o(1)}=n^{1-o(1)}.
]

No graph-theoretic endpoint extraction can repair this model: every fixed
level is already a matching and every weight is already phase aligned.

## 7. Rich triple fans and the prime-triple code also survive

The global graph is complete minus one matching.  Therefore every three
distinct outer vertices have
[
N-3
]
common neighbors.

Take an outer triple (i_0,i_1,i_2).
If no difference
[
i_a-i_b
]
is divisible by (m), then for every common inner vertex (j) the three
assigned primes are pairwise distinct:
[
q_{(i_0-j)\bmod m},
\quad
q_{(i_1-j)\bmod m},
\quad
q_{(i_2-j)\bmod m}.
]

Moreover the map
[
j\longmapsto
\bigl(
p(i_0,j),p(i_1,j),p(i_2,j)
\bigr)
]
has fibre at most
[
K=N^{o(1)},
]
because the first coordinate already determines (j\bmod m).

The number of bad ordered outer triples with some pair congruent modulo
(m) is
[
O(N^2K)=o(N^3).
]
Hence almost every rich triple fan has the same near-injective distinct
prime-triple code now proved in A01.

So neither common-neighbor richness nor the triple-prime code, even
together with exact (p\mid t), rules out the bad colored energy
abstractly.

## 8. A low-rank resultant surrogate can coexist too

To test the A04 low-rank side, attach the synthetic label
[
\mathcal R(i,j)=ij.
]
Then its whole matrix has rank one, and on every rectangle
[
\Delta_\square\mathcal R
=
(i_0-i_1)(j_0-j_1).
]

For any three distinct outer vertices,
[
j\longmapsto
\bigl(
\mathcal R(i_0,j)-\mathcal R(i_1,j),
\mathcal R(i_0,j)-\mathcal R(i_2,j)
\bigr)
]
is injective.

Thus even the combination
- dense root-pair graph,
- fixed-level matching structure,
- rich triple common neighborhoods,
- near-injective distinct prime triples,
- low-rank rectangle labels,
- and an injective two-row difference code

does not force the normalized endpoint by graph theory alone.

This surrogate is **not** claimed to satisfy the true quartic resultant
identity; its purpose is to show exactly which information is still missing.

## 9. Why the model is excluded only by critical height

The price is the score height:
[
L=\prod_{r<m}q_r\ge N^m.
]
Since (m=N/K=N^{1-o(1)}),
[
\log L\ge m\log N
\gg N.
]
Therefore
[
\max_i|T(U_i)|
\ge
L
=
\exp(\Omega(N)).
]

For an actual cubic with roots of critical height
[
M\asymp n^2=N,
]
a physical pair score has only polynomial height
[
|P(x)+P(w)|\ll_P M^3\ll_P N^3.
]

So the obstruction is excluded by an exponential-vs-polynomial height gap,
not by graph density or local fibre structure.

This matches the current A08 boundary in a stronger shared-root form:
high-height CRT gluing is easy; the unresolved theorem must exploit
critical height.

## 10. Consequence for A04

The final A04 target should no longer be phrased as a generic graph inverse.

The strongest surviving formulation is:

> Use the polynomial height of the **same physical pair-score potentials**
> to show that a near-complete shared-root graph cannot realize
> (N^{1-o(1)}) large-prime colors with near-baseline prime layers and
> supercritical normalized colored energy.

Equivalently, the missing theorem is a **critical-height colored
difference-potential inequality**.  The cyclic factorization above is a
sharp obstruction once height is removed.

Any proposed proof that only uses
- common-neighbor counts,
- fixed-level maximum degree,
- phase alignment,
- prime-triple code fibres,
- or low-rank rectangle labels

cannot close the main endpoint.
