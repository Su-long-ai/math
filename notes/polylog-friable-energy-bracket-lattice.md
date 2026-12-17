# Near-full short bracket lattices, up to exponentially many slots

17 December 2026 UTC. **Necessary structure of a hypothetical large
private row; not an exclusion of that row.** We sharpen the
[balanced bracket jets](polylog-friable-energy-balanced-bracket-jets.md)
in three respects. The supplied coefficients have log height
\(O(\sqrt{k}\log\log h)\) rather than \(O(k)\), deletion is charged
to rank *inside* the bracket space, and the vanishing still holds
when \(k\) is a small fixed power of \(h\).

## 1. Statement

Write \(L=\log h\), take \(k=2m\le h^\theta\) for fixed
\(0<\theta<1\), and use any \(k\) of the
[primitive private books](polylog-friable-energy-midpoint-filter.md#1-localize-all-cells-before-private-pruning)
\[
 x_i+y_i=h,\quad (x_i,y_i)=1,\quad
 x_i=c_x a_i,\quad y_i=c_y b_i .
\]
The \(a_i,b_i\) are squarefree on disjoint palettes of primes
at most \(C L^{3/2}\), coprime also to the fixed factors.
No real clumping is needed here.

For a fixed positive integer \(R\), prescribe a nonempty family
\(\mathcal R\subseteq\{0,\ldots,R\}^k\). Put
\[
 \ell=\log L+\log(2|\mathcal R|),\qquad
 W=\left\lceil C_{\theta,R,C}\sqrt{k}\,L^{1/4}\sqrt\ell\right\rceil ,
 \qquad
 d=\binom{k}{m}-\binom{k}{m-1}.
\]
Assume \(\sqrt L\,\ell=o(k)\), so \(W=o(k)\). In the balanced
bracket space there are at least
\((1-O(1/\log L))d\) linearly independent **integral** vectors
\(c=(c_S)_{|S|=m}\) with
\[
               \log\|c\|_\infty\le \sqrt{k}\log L              \tag{1}
\]
such that for all \(r\in\mathcal R\) and \(I\subseteq[k]\)
with \(|I|\le m-W\),
\[
 \sum_{S\supseteq I} c_S
       \prod_{i\in S}x_i^{r_i}
       \prod_{i\notin S}[-(-y_i)^{r_i}]=0.                     \tag{2}
\]
Membership and nonmembership can both be pinned at this total
cost, by inclusion-exclusion. At power zero the slot is \((1,-1)\).
In particular, even a family of polynomial cardinality in \(L\)
costs only \(W=O(\sqrt k\,L^{1/4}\sqrt{\log L})\), uniformly in
the allowed \(k\).

## 2. Elementary chains and the integral volume of the bracket space

On the space \(V_j(n)\) with the \(j\)-subsets of \([n]\) as
orthonormal basis, let \(U\) sum all one-element extensions and
\(D=U^*\) sum all one-element deletions. Counting gives
\(DU-UD=(n-2j)1\) at level \(j\). In particular \(U\) is injective
below the middle. From a vector \(v\) at level \(i\le n/2\)
with \(Dv=0\), one gets a chain
\[
 D U^a v=a(n-2i-a+1)U^{a-1}v,\qquad 0\le a\le n-2i
\]
with the right side read as zero at \(a=0\); the next raising
step is zero by taking norms. Choosing an orthogonal basis of
such starting vectors at each level gives orthogonal chains:
move raising operators to the other side and apply the formula.
Their dimensions fill each level by telescoping the starting
multiplicities \(\binom ni-\binom n{i-1}\). Write
\[
 d_n(j)=\binom n{n/2-j}-\binom n{n/2-j-1}
\]
for the multiplicity at half-length \(j=n/2-i\), zero if
inadmissible.

Here \(H=\ker(D:V_m(k)\to V_{m-1}(k))\) has dimension \(d\).
It is precisely the balanced bracket space: products over
perfect matchings of \(X_iY_j-X_jY_i\) are killed by \(D\),
and the noncrossing products have distinct ballot leading
terms with coefficient one, numbering \(d\) by reflection.
The unit triangular minor also shows these products span
\(H\cap\mathbb Z^{\binom{k}{m}}\) integrally.

For any rational subspace \(V\) denote the covolume of its
integer lattice by \(\mathcal H(V)\). We claim
\[
 \boxed{\displaystyle
 \log\mathcal H(H)=\frac12\sum_{j=1}^m d_k(j)\log(1+1/j)
                   \ll d\sqrt k .}                            \tag{3}
\]
In fact the squared nonzero singular values of \(D\) are
\(j(j+1)\) with multiplicities \(d_k(j)\), by the chains.
The image index over the integers is
\(\prod_{j=1}^m j^{d_k(j)}\). Here is the relevant special case
of the [Wilson inclusion diagonal form](https://www.sciencedirect.com/science/article/pii/S0195669813800467).

Use the vectors
\(\langle A\rangle_t=\sum_{B\supseteq A,\ |B|=t}e_B\)
for \(A=\{a_1<\cdots<a_i\}\) with \(a_l\ge2l\)
and \(i\le\min(t,n-t)\). These form an integral basis.
Induct on \(n\), first for \(t\le n/2\). Splitting off coordinate
\(n\), the subsets \(A\) omitting it give the asserted basis
in the part omitting \(n\); at \(n=2t\) they automatically
have size at most \(t-1\). Those containing \(n\) give the
basis of the \(t-1\) part after its removal. This is a block
triangular change, with the cases \(t=0,n=0\) immediate.
Above the middle, complement the indexing \(t\)-sets and
expand the condition of avoiding \(A\) by inclusion-exclusion.
Every subset of an allowed \(A\) is allowed, so this is triangular
with diagonal \(\pm1\). Finally
\(U\langle A\rangle_{m-1}=(m-|A|)\langle A\rangle_m\);
transpose to get the claimed index. The product of nonzero
singular values divided by that index equals \(\mathcal H(H)\):
the integer rows have that product as volume, the index is the
gcd of their maximal minors, and the primitive exterior products
of a rational subspace and its orthogonal complement have the
same norm by complementation.

We will use the elementary binomial bounds
\[
 d_n(j)\ll \frac{2^n(j+1)}{(n+1)^{3/2}}
          \exp(-c j^2/(n+1)),\qquad d\asymp 2^k/(k+1)^{3/2}.
\]
Indeed take the ratio of the indicated binomial to the central
one by multiplying consecutive ratios, and use the exact
difference factor \((2j+1)/(n/2+j+1)\).
These bounds summed with \(\log(1+1/j)\le1/j\) prove (3).

## 3. Rank of a deleted scope, with no factor growing in k

Fix a scope \(J\subseteq[k]\), \(n=|J|\), and delete masks
satisfying \(\big||S\cap J|-n/2\big|>a\), \(a\ge0\).
The rank of the map restricting \(H\) to these coordinates is
\[
                \sum_{j>a}d_n(j)d_{k-n}(j).                   \tag{4}
\]
To see this, take chains separately in \(J,J^c\). In a tensor
of two chains with half-lengths \(j_1,j_2\), the middle level
has dimension \(2\min(j_1,j_2)+1\). One level down has the
same dimension if \(j_1\ne j_2\), and one less if equal.
The total lowering map onto that lower level is surjective
within the tensor by the same commutator and adjoint argument.
Thus only equal half-lengths contribute, with one kernel
direction each. In such a tensor all components of that
direction at local weights \(-j,\ldots,j\) are nonzero, by
the adjacent two-term recurrence from the lowering formula.
The deleted-coordinate projection selects whole local weights
and the chain tensors remain orthogonal there. This proves (4).

Writing \(n_0=\min(n,k-n)\), the binomial bounds give
\[
  d^{-1}\sum_{j>a}d_n(j)d_{k-n}(j)
       \ll \sum_{j>a}\frac{(j+1)^2}{(n_0+1)^{3/2}}
                         e^{-c j^2/(n_0+1)}
       \ll e^{-c' a^2/(n_0+1)}.                               \tag{5}
\]
In contrast, dividing a raw count of atypical masks by \(d\)
can lose a factor comparable to \(k\).

For each \(r\in\mathcal R\), each \(1\le u\le R\), and each
variable prime, take the scope of its occurrences with \(r_i=u\).
The preferred bit is constant on that scope by the palettes.
For the fixed factors take also the scopes \(r_i=u\).
On each nonempty scope of size \(n\), delete as above with
\(a=C_0\sqrt{n\ell}\). There are
\(O_{C,R}((1+L^{3/2})|\mathcal R|)\) scopes. By (5), taking a
large absolute \(C_0\), the subspace \(H'\) with all deleted
coordinates zero still has dimension \(d'\ge(1-O(L^{-10}))d\).
Also \(\mathcal H(H')\le\mathcal H(H)\): intersection with a
coordinate kernel cannot increase integer covolume. For a
nonzero coordinate functional on the current space, the ratio
is the norm of its orthogonal projection divided by the positive
generator of its values on the integer lattice, by splitting
off a lattice lift of that generator.

## 4. Many short vectors and the integer snap

For clarity the elementary volume step works in the sup norm.
In \(H'\), a standard Gaussian has each ambient coordinate of
variance at most one. There are at most \(2^k\) coordinates.
Thus the cube of radius \(C_1\sqrt{k}\) has Gaussian probability
at least \(1/2\) by a union bound, and section volume at least
\((2\pi)^{d'/2}/2\) by the maximum Gaussian density.
Put \(B=\exp(\sqrt{k}\log L)\). The cube of radius \(B/2\)
therefore has section volume at least
\((cB/\sqrt{k})^{d'}\). Averaging over translations modulo the
integer lattice, one translate of the lattice has at least
\((cB/\sqrt{k})^{d'}/\mathcal H(H')\) points in this cube.
Subtract a fixed point. If the resulting integer vectors span
dimension \(d''\), their number is at most \((2B+1)^{d''}\)
by projection onto independent coordinates. Equation (3)
now gives \(d''\ge(1-O(1/\log L))d\), proving (1).

For a fixed \(r\), denote the unsigned monomials in (2) by \(M_S\).
Only surviving masks matter. The log ratio of the largest
monomial to the gcd \(A\) of all the surviving monomials is
at most
\[
 \log(\max M_S/A)
 \ \ll_{C,R}\ \sqrt\ell
   \left(\sum_{p\ {\rm variable}}\sqrt{n_p}\log p
                    +\sqrt k\log(c_xc_y)\right)
 \ \ll_{C,R}\ \sqrt{k}\,L^{5/4}\sqrt\ell .                     \tag{6}
\]
Here \(n_p\) counts all occurrences before splitting by the
bounded power \(u\). The first bound sums the ranges of the
prime exponents, each controlled by at most \(R\) scopes.
For the second use \(\sum n_p\log p\le2kL\),
\(\sum\log p\ll_C L^{3/2}\) on the variable palette, and
\(\log(c_xc_y)\le2L\). In particular \(A\) is coprime to \(h\).

For \(|I|=m-v\) with \(v\ge W\), the sum in (2) is divisible
by \(h^v\): zero the second coordinate on \(I\) in the bracket
expansion, leaving at least \(v\) brackets untouched, each
zero modulo \(h\). It is separately divisible by \(A\).
The essential count is that the number of terms **after the
positive pins** is at most \(\binom{m+v}v\le k^v\), not
\(2^k\) at this step. Divide by \(A\); the log of the
absolute upper is at most
\[
              \sqrt{k}\log L+\theta v L+
                           O_{C,R}(\sqrt{k}L^{5/4}\sqrt\ell)
                    < vL
\]
for the large enough constant in \(W\). Thus (2) follows.
For mixed pins use inclusion-exclusion only **after** this snap.

This gives many more slots and substantially smaller coefficients.
It still gives no prescribed surviving coordinate, or any
independent reason that a short vector has nonzero evaluation
on the actual private inputs. In particular the near-full
dimension is a fraction of the bracket space, not of the whole
middle layer.

[Exact finite replay](../experiments/polylog_friable_bracket_lattice.py)
checks the integral bases, volumes, restriction ranks and
powered slot identities. It does not prove the asymptotic claim.
