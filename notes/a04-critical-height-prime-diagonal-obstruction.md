# A04: critical-height prime-diagonal obstruction for arbitrary pair-score potentials

Status: **PROVED abstract obstruction.**

This strengthens the previous cyclic high-height model drastically.

Even at linear pair-score height, one can realize simultaneously:

- an (N^{2-o(1)})-edge shared-root graph;
- large first primes (p\asymp N);
- the exact divisor relation (p\mid t), in fact (p=t);
- fixed exact levels that are matchings;
- baseline (N^{1+o(1)}) prime layers;
- normalized atom cap (1/N);
- perfect phase alignment;
- (N^{3-o(1)}) rich outer triples with (N^{1-o(1)}) common neighbors;
- an **injective** distinct-prime triple code on every common neighbor;
- and a low-rank synthetic resultant code.

Yet the normalized colored energy remains
[
N^{1-o(1)},
]
a full (N^{1/2-o(1)}) above the live target when (N=n^2).

Therefore even **critical polynomial height + graph structure + exact
(p\mid t)** are insufficient for arbitrary pair-score potentials.

The final theorem must use the fact that the potentials are the physical
two-root cubic image
[
T(x,w)=P(x)+P(w)
]
of one common (n)-point root set.

## 1. Pair-score potentials of linear height

Fix a constant
[
0<\vartheta<1/2
]
and a large integer (N).

Take outer pair vertices
[
U_i,quad 0\le i<N,
]
and inner pair vertices
[
V_j,quad 0\le j<N.
]
Assign exact score potentials
[
T(U_i)=4N+i,
qquad
T(V_j)=3N+j.
]
Thus every scalar difference is
[
t(i,j)=T(U_i)-T(V_j)=N+i-j
]
and satisfies
[
1\le t(i,j)\le2N-1.
]

All pair-score potentials have height (O(N)), far below the actual cubic
allowance (O(N^3)) at critical root height (M\asymp N).

## 2. Retain prime diagonals only

Let
[
\mathcal P_N
=
\{p\text{ prime}:N\le p\le(1+\vartheta)N\}.
]
Retain the edge ((U_i,V_j)) iff
[
t(i,j)\in\mathcal P_N.
]
Assign to that edge the first-prime color
[
p(i,j)=t(i,j).
]

Hence on every retained edge,
[
oxed{p=t}
]
exactly.

For a fixed prime (p=N+k), (0\le k\le\vartheta N), the edge condition is
[
i-j=k.
]
Therefore the whole (p)-layer is one partial matching of size
[
m_p=N-k=2N-p.
]
In particular
[
(1-\vartheta)N\le m_p\le N.
]

Thus every first-prime layer is exactly at the baseline pair scale (N),
and every fixed exact scalar level is a matching.

## 3. The global graph is still subpolynomially dense

The prime number theorem gives
[
|\mathcal P_N|
=
N^{1-o(1)}.
]
More precisely,
[
|\mathcal P_N|
\asymp_\vartheta
\frac{N}{\log N}.
]

Since every retained prime diagonal has at least
((1-\vartheta)N) edges,
[
|E|
=
\sum_{p\in\mathcal P_N}m_p
\gg_\vartheta
\frac{N^2}{\log N}
=
N^{2-o(1)}.
]

So the graph has the same exponent-level density as the actual marked
root-pair graph.

## 4. Normalize with the genuine atom scale

Give every retained edge the positive weight
[
\lambda_{ij}=\frac1N.
]
Then
[
\lambda_{ij}=N^{-1}.
]
With (N=n^2), this is exactly the genuine first-prime atom scale
[
n^{-2}.
]

For one prime,
[
W_p(p)
=
\sum_{(i,j):t(i,j)=p}\lambda_{ij}
=
\frac{m_p}{N}
\in[1-\vartheta,1].
]

Every prime layer therefore has constant positive mass and all weights are
perfectly phase aligned.

The aggregate mass is
[
\sum_{p,t}W_p(t)
\asymp
\frac{N}{\log N}
=
N^{1-o(1)},
]
matching the exponent scale of the true aggregate first-prime mass.

## 5. The colored energy is supercritical

Since each prime uses a single exact level,
[
\sum_tW_p(t)^2
=
W_p(p)^2
\ge
(1-\vartheta)^2.
]
Hence
[
oxed{
\sum_{p,t}W_p(t)^2
\ge
(1-\vartheta)^2|\mathcal P_N|
\gg
\frac{N}{\log N}
=
N^{1-o(1)}.
}
]

The live A01 endpoint is
[
\sum_{p,t}W_p(t)^2
\ll
n^{1+o(1)}
=
N^{1/2+o(1)}.
]

Thus this critical-height arbitrary-potential model exceeds the target by
[
N^{1/2-o(1)}
=
n^{1-o(1)}.
]

## 6. Rich triple fans are forced automatically

Let
[
c(i_0,i_1,i_2)
=
|N(U_{i_0})\cap N(U_{i_1})\cap N(U_{i_2})|.
]
Then
[
\sum_{i_0,i_1,i_2}c(i_0,i_1,i_2)
=
\sum_j d(V_j)^3.
]
By convexity,
[
\sum_jd(V_j)^3
\ge
\frac{|E|^3}{N^2}
\gg
\frac{N^4}{(\log N)^3}.
]

Therefore the average triple codegree is
[
\gg
\frac{N}{(\log N)^3}
=
N^{1-o(1)}.
]
A threshold argument gives
[
oxed{
N^{3-o(1)}
}
]
ordered outer triples with
[
oxed{
c(i_0,i_1,i_2)=N^{1-o(1)}.
}
]

So the model contains the same rich shared-root fan reservoir as A01/A04.

## 7. The prime-triple code is injective

Fix three distinct outer indices
[
i_0,i_1,i_2
]
and a common inner neighbor (j).

The three prime colors are
[
p_r=N+i_r-j,
qquad r=0,1,2.
]
They are automatically pairwise distinct because the (i_r) are distinct.

Moreover one prime already determines the common inner vertex:
[
j=N+i_0-p_0.
]
Hence
[
oxed{
j\longmapsto(p_0,p_1,p_2)
}
]
has fibre exactly one.

This is stronger than the (N^{o(1)})-fibre prime-triple code currently
available in the physical rich fan.

Thus near-injective cross-prime shared-root provenance alone cannot close
the normalized endpoint.

## 8. Fixed-level shared endpoints are absent

For one exact level (t=p), the equation
[
i-j=p-N
]
defines a partial matching.

Hence two distinct same-((p,t)) edges never share an outer or inner pair
vertex.

The A05 shared-endpoint deletion therefore does nothing to this model.

This also shows why the fixed-(t) almost-matching provenance isolated by
A02 cannot by itself control the auxiliary zero frequency.

## 9. Low-rank rectangle labels can be added simultaneously

Attach the synthetic label
[
\mathcal R(i,j)=ij.
]
Its whole matrix has rank one, and
[
\Delta_\square\mathcal R
=
(i_0-i_1)(j_0-j_1).
]

For every fixed distinct outer triple,
[
j\longmapsto
\bigl(
\mathcal R(i_0,j)-\mathcal R(i_1,j),
\mathcal R(i_0,j)-\mathcal R(i_2,j)
\bigr)
]
is injective.

So the abstract model can simultaneously mimic:

- low-rank rectangle structure;
- maximal two-row difference support;
- rich shared-root fans;
- and injective prime triples.

Again, (\mathcal R) is only a surrogate and is not asserted to satisfy
the true quartic resultant identity.

## 10. What this changes

The previous A04 cyclic construction showed that graph-rich prime coloring
is possible at exponential score height.

The present construction is stronger:
[
oxed{
\text{arbitrary pair-score potentials of height }O(N)
\text{ already suffice.}
}
]

Therefore the correct final discriminator is **not** polynomial height by
itself.

The missing physical hypothesis is that the (N=n^2) pair vertices are
not free: they are generated by only (n) roots through
[
T(U)=P(x)+P(w).
]

This is a severe algebraic/additive compression which the prime-diagonal
model ignores.

## 11. Updated A04 target

A final A04 theorem must exploit the common two-root origin of the
pair-score potentials.

A clean formulation is:

> **Physical pair-score colored-energy theorem.**
> For
> [
> \mathcal T
> =
> \{P(x)+P(w):(x,w)\in A^2\},
> qquad |A|=n, M\asymp n^2,
> ]
> the prime-diagonal concentration pattern above cannot occur with
> (n^{4-o(1)}) actual marked edges and the genuine first-prime
> normalization.

Equivalently, one must use an additive/incidence theorem for the cubic
two-root image, not another abstract graph inverse.

The prime-diagonal construction is now the sharp abstract countermodel
against which such a theorem should be measured.
