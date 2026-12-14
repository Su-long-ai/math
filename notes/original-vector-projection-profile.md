# The full rational projection profile at a typical prime

**PROVED.** The correct cost of common-coordinate reduction modulo a
prime is obtained by taking the best *ordinary rational subspace*
obstruction. The prime may vary; the exceptional set has a fixed power
saving in its count for any fixed loss. No progression containment
or short basis of the low-doubling set is assumed.

## 1. Statement

Fix \(d,C,\beta>0\) with \(d\) integral. Suppose
\[
 A\subset[-N^C,N^C]^d\cap\mathbb Z^d,\qquad
 0<|A+A|\le N^{o(1)}|A|,\qquad P=N^{\beta+o(1)}.
\]
For a rational linear subspace \(V\le\mathbb Q^d\), write
\(|A/V|\) for the number of cosets meeting \(A\). Put
\[
             B_A(m)=\min_V m^{\dim V}|A/V| .
\]
In particular the two endpoints are \(|A|\) and \(m^d\). Then
for every fixed \(\epsilon>0\) there exists \(\eta>0\) such that
outside \(O(N^{\beta-\eta})\) primes \(p\in[P,2P]\),
\[
             \boxed{N^{-\epsilon} B_A(p)
                        \le |A\bmod p|\le B_A(p).}                    \tag{1}
\]
The same inequalities hold for all but \(o(P)\) integers
\(p\in[P,2P]\), without the power estimate for that exceptional set.
The upper bound is exact for every positive integer modulus: the
lattice \(V\cap\mathbb Z^d\) has rank \(\dim V\) and so contributes
at most \(m^{\dim V}\) residues in each coset. All implicit losses
and the choice of \(\eta\) may depend on the fixed parameters.

To prove the prime lower bound it is enough to rule out any
subsequence with \(N^{\beta-o(1)}\) exceptions for one fixed
\(\epsilon\). We do this by induction in \(d\), with dimension zero
immediate. We can pass to further subsequences and take
\(|A|=N^{b+o(1)}\). In using the induction hypothesis, a loss \(o(1)\)
in the exponent is available on all but a vanishing fraction of a
specified \(N^{\beta-o(1)}\) list of primes: first prescribe each
fixed loss, then let it decrease sufficiently slowly.

## 2. A fibre weight and its inheritance

Let \(L=N^{o(1)}\) vary from line to line. Fixed signed folds of
\(A\) have size at most \(L|A|\) by Plünnecke–Ruzsa. For any
additive map \(\phi\), their images have size at most \(L|\phi A|\):
add a largest fibre of \(A\) to one representative of each image.
Put \(D=A-A\), and define
\[
 w(V)=\log_N(|A|/|A/V|),\qquad K_V=D\cap V .
\]
A largest fibre of \(A\) translated into \(V\) gives a lower bound.
Adding distinct coset representatives from \(A\) gives the upper:
\[
     N^{w(V)}\le |K_V|\le |(lD)\cap V|\le L N^{w(V)}
                     \quad (l\ge1\text{ fixed}).                     \tag{2}
\]
In particular \(K_V\) has low doubling. For \(U\le V\), the
corresponding weight on \(K_V\) satisfies
\(w_{K_V}(U)\le w(U)+o(1)\), since a largest fibre translated
to zero lies in \((2D)\cap U\). These inequalities are uniform in
the subspaces. The same last inequality holds for any subset
of \(A\) in place of \(K_V\), even before checking its doubling.

## 3. Splitting off a rich proper subspace

Suppose a nonzero proper \(W\) satisfies
\(w(W)\ge\beta\dim W\). Choose such a \(W\) maximizing
\(w(W)-\beta\dim W\) over *proper* subspaces including zero.
This maximum exists as the possible cardinalities and dimensions
are finite. Write \(j=\dim W\) and take \(j\) fixed on a subsequence.
The vectors \(K_W\) span \(W\), since replacing \(W\) by their span
preserves all the coset equalities on \(A\) and otherwise improves
the maximum. By minors of independent such vectors there is an
integer matrix \(\pi\) of polynomial height, of rank \(d-j\), with
kernel \(W\) over \(\mathbb Q\). There is also a projection onto
\(j\) coordinate axes giving an isomorphism of \(W\) with
\(\mathbb Q^j\); use these coordinates for \(K_W\).

For every \(U\le W\),
\[
      w(W)-w(U)\ge\beta(j-\dim U).
\]
By (2) each \(U\)-coset contains at most \(LN^{w(U)}\) points
of \(K_W\). Thus \(B_{K_W}(p)\ge p^j/L\) in those coordinates.
By induction \(|K_W\bmod p|\ge p^j/L\) on almost the entire
hypothetical exceptional list. Projection onto coordinate axes
can only *decrease* the observed size, even at primes where an
inverse fails. Independently apply induction to \(\pi A\);
this has low doubling and polynomial height. Its profile is
\[
             B_{\pi A}(p)=
               \min_{V\supseteq W}p^{\dim V-j}|A/V|.
\]
Modulo \(p\), distinct images under \(\pi\) give disjoint
translates of the residues of \(K_W\), since \(\pi K_W=0\).
Therefore
\[
 L|A\bmod p|\ge |(A+K_W)\bmod p|
       \ge |K_W\bmod p|\,|\pi A\bmod p|\ge B_A(p)/L,
\]
contradicting the fixed loss. This needs only two lower-dimensional
applications, not a union bound over all rational subspaces.

## 4. The sparse balanced case

Suppose \(w(V)\le\beta\dim V+o(1)\) uniformly on all proper
subspaces and \(b<d\beta\) by a fixed margin. We show a stronger
lower bound \(|A\bmod p|\ge|A|/L\) along almost all of any given
\(N^{\beta-o(1)}\) list. Use the
[weakest directional prime count, (2)](original-prime-vector-flag.md#2-the-weakest-directional-count-in-fixed-dimension)
on \(D\), with scale \(N\) and a fixed loss
\(0<\xi<d\beta-b\). Since every fixed signed fold of \(D\)
has size at most \(N^{b+o(1)}\), there is one rational hyperplane
\(W\) such that
\[
  \#\{p:\ (D\setminus W)\cap(p\mathbb Z)^d\ne\varnothing\}
                 \le N^{(b+\xi)/d+o(1)} .
\]
Remove these primes. Every remaining congruent pair from \(A\)
has its difference in \(K_W\).

By (2) every subspace \(U\le W\), including \(W\) itself,
satisfies \(w_{K_W}(U)\le\beta\dim U+o(1)\).
Apply induction to \(K_W\) in injective coordinate axes as above.
Its profile is at least \(|K_W|/L\). Thus along almost the whole
list, \(|K_W\bmod p|\ge|K_W|/L\). Adding a representative of
each such residue to \(K_W\cap (p\mathbb Z)^d\) and using low
doubling gives \(|K_W\cap(p\mathbb Z)^d|\le L\). Hence no
residue of \(A\) has more than \(L\) lifts, as required.
This proof includes \(d=1\), when \(W=0\).

## 5. Thinning the host, not just its sample

The remaining case has all proper weights at most
\(\beta\dim V+o(1)\) but \(b\ge d\beta\).
Choose \(0<\tau<\min(d\beta,\epsilon)/2\).
Use an integral linear functional \(\lambda\) injective on \(A\)
and of polynomial height (for instance signed digits with base
\(\lceil 4N^C+3\rceil\)). There is a prime
\(q\asymp Q=N^{b-d\beta+\tau}\) with
\[
                        |\lambda A\bmod q|\ge Q/L .
\]
Indeed each nonzero difference has only boundedly many prime
divisors at this scale, so for some prime the number of ordered
congruences is \(\le |A|+L|A|^2/Q\); now use Cauchy. Here
\(Q\) is smaller than \(|A|\) by a fixed power.

Let \(A'\) be a largest fibre of this congruence. Its size is at
least \(|A|/q\), and *every fixed signed fold of it* has size at
most \(L|A|/q\): it has a single \(\lambda\)-residue, so add one
representative of every occupied \(\lambda\)-residue from \(A\).
In particular \(A'\) has low doubling, size
\(N^{d\beta-\tau+o(1)}\), and all the proper weight upper bounds
by §2. Section 4 now gives
\[
              |A\bmod p|\ge |A'\bmod p|
                         \ge N^{d\beta-\tau-o(1)}
\]
along almost the whole putative exceptional list, contradicting
the threshold in (1) since \(B_A(p)\le p^d\). Ordinary random
subsampling alone would not lower the signed-fold budget in §4.

## 6. Positive integers and scope

Take a good prime \(q\in[P,2P]\) from (1) at fixed loss
\(\epsilon/4\). The physical stencil
[(3)–(5) and the integer count](../checkpoints/original-typical-prime-powers-by-physical-extrapolation.md)
apply coordinate by coordinate with power one: if the vector
polynomial is nonzero, take the lowest coefficient nonzero as a
vector, which would have to lie in \((q'\mathbb Z)^d\).
The image-fold inequality is §2 above. Replacing \(q\) by
\(q'=q/\gcd(q,w)\) costs at most \(\gcd(q,w)^d\) in size,
and \(B_A(q)\) and \(B_A(m)\) differ by at most a factor \(2^d\)
throughout the interval. For clarity, with
\(a=\log_N B_A(P)\), remove the steps of gcd \(>N^{\epsilon/(16d)}\)
(or use a still smaller fixed exponent so that \(q'\ge N^{\beta/2}\)).
For large \(N\) a bad value has exponent at most
\(a-3\epsilon/4\). A stencil of \(D_0+R\) bad values would imply
\(D_0(a-\epsilon/2)\le(D_0+R)(a-3\epsilon/4)+o(1)\), impossible
for sufficiently large fixed \(D_0\) since \(a\) is bounded.
Counting small prime divisors of \(m-q\) exactly as in §2 of
that proof gives \(o(P)\) bad integers. No uniformity in a growing number of sets
is asserted.

This does not treat a thin sequence of **prime powers** in higher
dimension. Merely marking \(p^h\)-divisibility still only supplies
\(P^{1+o(1)}\) distinct prime labels at base scale \(P\), not
\(P^{h+o(1)}\).

[Two true readings at raw zero](../checkpoints/original-vector-projection-profile.md)
· [finite checks](../experiments/original_vector_projection_profile.py)
