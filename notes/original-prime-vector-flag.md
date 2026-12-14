# Prime-labelled growth in several true coordinates

**PROVED.** This gives a fixed-order, coordinate-free version of
[prime translation](original-prime-translation-chords.md). It allows
arbitrary coincidences on hyperplanes, different primes contributing
different numbers of directions, and distinct prime scales. Applied
to actual third-degree chords, it preserves a common cofactor on
the square and cubic displacements. The scalar cut remains **OPEN**.

## 1. A flag of genuine divisibility counts

Let \(B\subset[-R^C,R^C]^l\cap\mathbb Z^l\) be finite and nonempty,
where \(l,C\) are fixed, \(R\to\infty\). For each \(0\le j<l\) put
\[
 M_j=\max\left(1,\min_{\dim U=j}
     \#\{p\ {\rm prime}:(B\setminus U)\cap (p\mathbb Z)^l\ne\varnothing\}\right),
\]
using rational **linear** subspaces. Thus \(M_0\) counts the
distinct primes on actual nonzero vectors, floored at one,
\(M_{l-1}\) requires them outside any chosen hyperplane, and
\(M_0\ge\cdots\ge M_{l-1}\). No prime can exceed \(R^C\).

For each fixed \(\xi>0\) there is an \(s=s(l,C,\xi)\) such that
\[
                 |s(B-B)|\ge R^{-\xi}\prod_{j=0}^{l-1} M_j.          \tag{1}
\]
In particular \(m\) primes with a positive fraction left outside
each hyperplane give growth to \(m^lR^{-\xi}\), allowing an
arbitrarily small adjustment of \(\xi\). It is enough to have
a **different** choice of witnesses for each hyperplane.
There is no assertion of one bounded order working for all losses.

Here is an elementary all-target version of the interpolation and
a zero estimate. See also the general method of translations in
[Philippon, *Lemmes de zéros dans les groupes algébriques commutatifs*](https://www.numdam.org/item/BSMF_1986__114__355_0/);
we prove the additive statement we need below.

## 2. The weakest directional count in fixed dimension

We first prove
\[
                  |s(B-B)|\ge R^{-\xi} M_{l-1}^{\,l}                 \tag{2}
\]
by induction. For \(l=1\) a nonzero vector has \(O_C(\log R)\)
prime factors and \(|B-B|\ge|B|\). In any dimension the claim
is immediate for \(m=M_{l-1}\le R^{\xi/l}\).
Suppose it fails otherwise at a sufficiently large fixed \(s\).
Choose \(0<\epsilon<\xi/(20l)\). Start with a fixed \(u_0\)
at least all the lower-dimensional orders in (2) for loss
\(\xi/(4l)\) and height exponent \(C'=10l(C+1)\).
At some \(u=u_0(l+1)^a\) with bounded nonnegative \(a\),
\(S=u(B-B)\) satisfies
\[
  N=|S|,\qquad |(l+1)S|\le NR^\epsilon,\qquad
  N<m^lR^{-\xi}.
\]
Indeed one can try more than \(Cl/\epsilon+2\) consecutive scales
and take \(s\) beyond them. Successive growth by \(R^\epsilon\)
would exceed \(R^{Cl}\). The height exponent \(C'\) does not
depend on these orders, since they are fixed before \(R\to\infty\).

Set \(W=lS+B\). Subtract one \(b_0\in B\) to get
\(|W|\le |(l+1)S|\). From primes counted at zero choose
\(m\) labels and a nonzero \(v_p\in B\cap (p\mathbb Z)^l\)
for each. Even if such vectors coincide, at least
\(m/O_C(\log R)\) of them are distinct by choosing a nonzero
coordinate of each vector. Keep one prime for each distinct
vector. In particular \(N\gg m/\log R\).
Independently sample points of \(W\) with probability \(R^{-4\epsilon}\).
There is a sample of size at most \(K=\lceil 2NR^{-3\epsilon}\rceil\)
such that **every** \(x\in lS\) has at least
\(\gg mR^{-4\epsilon}/\log R\) of its \(x+v_p\)'s in the sample.
Indeed the expected size is at most \(K/2\). For each \(x\) the
number of hits is binomial of mean at least a fixed positive
power of \(R\); the probability of less than half the mean is
exponentially small in the mean (apply Markov to \(2^{-{\rm hits}}\)).
A union bound over \(|lS|\le R^{O(1)}\) and Markov on size suffice.

There is a nonzero integer polynomial \(F\) of degree
\(D\ll_l K^{1/l}\), height \(R^{O_{C,l}(D)}\), vanishing on
the sample. Indeed take \(2K\) monomials up to such a degree
and integer coefficients between zero and \(R^{A D}\).
The evaluations are bounded by \(R^{(A+O_{C,l}(1))D}\);
take fixed \(A\) large and subtract two coefficient vectors
with the same sample evaluations. For every target \(x\) all
its matched primes divide \(F(x)\). Since
\[
  D\ll_l m R^{-(\xi+3\epsilon)/l},\qquad
  m R^{-4\epsilon}/\log R\gg D\log R
\]
by a fixed power, even bounding each such prime below by 2
forces \(F(x)=0\). Thus \(F\) vanishes on the entire \(lS\).

## 3. Escaping the zero set

In \(\mathbb C^l\) let \(X_i\) be the common zero set of
\(F(\cdot+v)\) for \(v\in iS\), \(0\le i\le l\),
with \(0S=\{0\}\). These sets are nested since \(0\in S\),
and \(0\in X_l\). As \(\dim X_0\le l-1\), some two consecutive
dimensions agree, say \(\dim X_i=\dim X_{i+1}=j\).
For a \(j\)-dimensional irreducible component \(Z\) of \(X_{i+1}\),
each \(Z+v\), \(v\in S\), is a top-dimensional component of \(X_i\).
There are at most \(D^{l-j}\) such components. Indeed starting with
affine space, intersect with \(l-j\) successive generic linear
combinations of the defining equations. At each step no component
of dimension \(>j\) is contained in all those equations, so one
can avoid vanishing identically on each such component. The
top-dimensional degree after the cuts is bounded by Bézout, and
each original \(j\)-component is retained.

Let \(H=\{w:Z+w=Z\}\). It is a complex linear space: for
\(w\in H\) and \(z\in Z\), all \(z+kw\) for integral \(k\)
belong to \(Z\), hence so does the entire line. This also shows
\(\dim H\le j\). If \(j=0\), we would have \(N\le D^l\),
contrary to \(D^l=O_l(NR^{-3\epsilon})\).
Otherwise put \(c=l-j\) and choose an integral linear surjection
\(\pi:\mathbb Q^l\to\mathbb Q^c\) (surjective over \(\mathbb Q\))
annihilating all of \((S-S)\cap H\). This is possible with
coefficients of size at most \(R^{O_l(C+1)}\): take an independent
sublist of at most \(j\) such differences and use minors to solve
for independent rows of the annihilator. Concretely the minors
use at most \(l\) entries of size \(4uR^C\) per product,
so \(\pi B\) has height at most \(R^{C'}\).
Equal translates of \(Z\) now have the same projected address.
Hence
\[
                  |\pi S|\le D^c.
\]
On the other hand \(\pi B\) retains at least \(m\) primes outside
each rational hyperplane by taking its preimage. The induction
hypothesis at dimension \(c<l\) gives
\[
           |\pi S|\ge m^cR^{-\xi/(4l)}
                          >D^c
\]
for large \(R\), a contradiction. This proves (2).

## 4. The whole product

Prove (1) by induction, with the same one-dimensional start.
Put \(\tau=\xi/(4l^2)\). If no consecutive \(M_{i-1},M_i\)
satisfy \(M_{i-1}>R^\tau M_i\), the product is at most
\(R^{l^2\tau}M_{l-1}^l\) and (2) at loss \(\xi/2\) suffices.
Otherwise choose such a gap \(i\) and an \(i\)-dimensional rational
subspace \(U\) attaining the minimum for \(M_i\).
At most \(M_i\) primes have any witness outside \(U\).
For each \(j<i\) and each \(j\)-dimensional subspace of \(U\),
at least \(M_j-M_i\ge M_j/2\) labels have witnesses in \(B\cap U\)
outside this smaller subspace. Consequently \(B\cap U\) spans \(U\):
otherwise enlarge its span to a hyperplane in \(U\).
Project \(U\) injectively onto \(i\) coordinate axes, preserving
those counts as lower bounds. For the quotient choose an integral
linear map of rank \(l-i\) with kernel \(U\), again using minors
on actual vectors of \(B\cap U\). It maps \(B\) to a table
whose count at dimension \(j\) is at least \(M_{i+j}\)
by taking preimages (including the floor at one).
Apply the lower-dimensional statements (1) with loss \(\xi/4\)
to these two sets. Use one representative per projected signed
sum and add every signed sum in the first subspace to it.
The resulting sets are disjoint across the distinct projections.
Taking the sum of the two fixed orders and absorbing the factor
\(2^{-i}\) proves (1). All possibilities for the gap and the
dimension can be accommodated by a single fixed order by padding.

[True cubic application and boundary](../checkpoints/original-prime-vector-flag.md)
· [exact finite audit](../experiments/original_prime_vector_flag.py)
