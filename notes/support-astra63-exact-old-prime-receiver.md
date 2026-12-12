# Exact source-adaptive diagonal quadratic tests at the old balanced prime

**Status: an exact-receiver upper bound, not a supply theorem.** On the same actual integer words and old mark, an arbitrary early menu of \(J\) exact diagonal-quadratic tests with arbitrary affine corrections catches only \(LJ n^{-\delta/3}\) of the \(T_8/p\) scale if \(T_8\ge n^{5+\delta}\). This is a count of real/integer zero residuals, **not** of zeros modulo \(p\); there is no additional smaller prime. For this exact problem it avoids the Walsh cleanup loss in the small-prime real-angle transfer. It does not assume or prove a small source menu for the two genuine secant parameters.

## 1. Statement

Normalize a fixed cubic as \(g(x)=x^3+\kappa x\) via \(x=3a u+b\) (up to a fixed affine output change); use the original normalized root set and its positive tail. Write \(L=M^{o(1)}\), \(n=|A|\), \(T=T_8(A)\), and for any old prime \(p\asymp n\) set
\[
 i=(z,t),\qquad z=\sum_{j=1}^4g(x_j)\in\mathbb Z,\qquad
 t=g(x_1)+g(x_2)\pmod p,\qquad W_p=\sum_i m_i^2 .
\]
Here \(m_i\) is the genuine number of owners in the cell. For each source \(x\) choose an arbitrary menu of at most \(J\) affine corrections and target orientations \(\sigma\), and test
\[
              \sum_{j=1}^4x_j y_{\sigma(j)}^2+A(x)\cdot y+c(x)=0
                           \quad\text{over }\mathbb C.                 \tag{1}
\]
A nonzero source-dependent scalar on the quadratic top is also allowed, by division. Consider an actual marked word \((x,y)\) in the same cell. For typical old \(p\), with the finite initial tail deletion accounted for, the number passing at least one test is
\[
                 \ll_f LJ\bigl(n^{4/3}W_p^{2/3}+n^4\bigr)
                      + L(T^{7/8}/p+n^4).                            \tag{2}
\]
Here \(W_p\) can denote the original undeleted \(W_p\). In particular when \(T\ge n^{5+\delta}\), \(\delta>0\), the bound is
\[
                          \ll_f LJ(T/p)n^{-\delta/3}.                  \tag{3}
\]
These absolute bounds apply without change to any bounded complex weighting on the same marked words, including the genuine crossed physical phase \(e(d[s(x)-s(y)])\) for arbitrary real \(d\). For \(\kappa=0\) the positive-tail estimate \(LJ n^{4/3}W_p^{2/3}\) holds cellwise for every mark, without choosing a typical prime; dropping the mark entirely gives \(LJ n^{4/3}T^{2/3}\).

Throughout, typical means outside a fraction tending to zero among \(p\in[n,2n]\), using slowly growing \(n^{o(1)}\) factors. Only polynomial-height score differences go into the divisor averaging; under a fixed excess we may assume \(M\le n^C\), the regime in which subpower \(M\)-loss is also subpower \(n\)-loss. The finite conductor primes are excluded. Technical provenance: this is a real-zero variant of the [main mixed diagonal Gram receiver](https://github.com/Su-long-ai/math/blob/1378171e12fea90b4335ac0a75c8b2fcf2c092d7/checkpoints/original-smooth-polarization.md), using its normalized top, plus the matching weight accounting in the [unclipped marked ledger](https://github.com/Su-long-ai/math/blob/3de983d/checkpoints/original-marked-crossing-walsh.md).

## 2. Common target at three exact source tops

Split into the at most \(24\) classes of each fixed \(\sigma\), then relabel source coordinates so the tops are as in (1) with identity permutation. The source mark now selects its corresponding fixed pair of slots. Fix three source rows. If their \(3\times4\) matrix has rank three, let \(C=(C_1,\ldots,C_4)\) be its nonzero signed cofactor vector. A possible common point at projective infinity would have
\[
             (Y_1^2,\ldots,Y_4^2)\ \parallel C,\qquad
                         Y_1^3+\cdots+Y_4^3=0.
\]
Equivalently some choice of square roots of the \(C_j\) has \(\sum_j C_j\sqrt{C_j}=0\): the nonzero proportionality scalar can be scaled out over \(\mathbb C\). One can write the radical-free detector as
\[
 D(C)=\left[(w_1+w_2-w_3-w_4)^2-4(w_1w_2+w_3w_4)\right]^2
                                      -64 w_1w_2w_3w_4,\quad w_j=C_j^3.
\]
Indeed, the sum of the first pair of radicals must be the negative of the second pair; after squaring, the resulting equation is \(w_1+w_2-w_3-w_4+2\varepsilon\sqrt{w_1w_2}-2\varepsilon'\sqrt{w_3w_4}=0\). Multiplying the four sign choices gives the displayed formula and works also at zero. If \(D(C)\ne0\), the projective intersection of the three homogenized receiver quadrics and the cubic true-score level has no point at infinity. It is finite, since any positive-dimensional projective variety meets a hyperplane. Bézout bounds it by \(3\cdot2^3=24\), uniformly in all the affine corrections.

On positive rows the nonzero real cofactor vector has both signs. Vanishing of the radical sum requires the separate vanishing of the sums over its positive and negative entries (real and imaginary parts). There must be at least two of each, hence exactly four nonzero entries and two equal positive magnitudes and two equal negative magnitudes. In a fixed pairing this forces a common ratio of two raw dyad sums on all three sources. For one fixed source this positive ratio is \(A/B\) with positive coprime polynomial-height integers \(A,B\). Every other source with that ratio has raw sums \(s=kA,t'=kB\), and raw differences \(r,u\) satisfying
\[
      4z=s(s^2+3r^2+4\kappa)+t'(t'^2+3u^2+4\kappa).
\]
In particular \(k\mid4z\) (\(z>0\) on the tail). For each \(k\) the remaining equation is a positive definite two-variable norm. Multiplying by a fixed formed coefficient reduces it to \(U^2+d V^2=N\) with polynomial height nonnegative \(N\) and \(d>0\). A nonzero \(N\) has \(M^{o(1)}\) representations uniformly in \(d\), by passage to the imaginary quadratic maximal order and counting ideals of prescribed norm (at most the squared divisor function, with at most six units); \(N=0\) has just the zero pair. The three pairings cost a constant. Thus the number of rank-three exceptional triples is at most \(L m_i\) in any cell. We may just use \(m_i\) possible targets for each such triple.

## 3. Low-rank sources: pure cubic

The pure case uses the **true**, not reduced, span. Proportional positive source rows on the same nonzero cubic score are equal. For two independent source rows \(x,x'\), select an invertible two-coordinate projection on their rational linear plane. In projected coordinates \((u,v)\in\mathbb Z^2\), clearing denominators in the true homogeneous score gives \(F(u,v)=Dz\), with \(F\) integral binary cubic and \(D,z\) nonzero polynomial-height integers. This change of coordinates is injective for the source owners. If \(F\) is irreducible over \(\mathbb Q\), use [Bombieri–Schmidt, On Thue's equation, Theorem 1](https://doi.org/10.1007/BF01405092), and their [correction](https://doi.org/10.1007/BF01389050): for a fixed degree an irreducible binary form has \(O_d(d^{\omega(h)})\) primitive solutions to \(F(u,v)=h\), uniformly in its coefficients. Conventions on primitive form or sign only change the constant; division by content, then \(\gcd(u,v)^3\mid Dz\) handles nonprimitive vectors. If \(F\) has a rational linear factor, a primitive integer such factor divides \(F\) in \(\mathbb Z[u,v]\) after accounting for content. Its nonzero value divides \(Dz\). Fix that value; the residual equation has at most two roots along its affine line, unless \(F\) is a constant multiple of the cube of the same linear factor. This last case would give a line segment on the true score in the strictly positive region around an existing source point. The Hessian of \(\sum x_j^3\) is positive definite there, ruling this out. Thus a plane supplies at most \(L\) true source points. Rank-at-most-two triples number \(\ll Lm_i^2\), paid by the trivial \(m_i\) target bound.

## 4. Low-rank sources: nonpure cubic, with the ACTUAL old mark

For typical \(p\) (also \(p\nmid6\kappa\)), write \(d_r\) for the number of actual normalized roots with residue \(r\). Then \(E_p=\sum_r d_r^2\ll L n\): the diagonal contributes \(n\), and each nonzero integer raw difference is divisible by at most \(O_C(1)\) primes of size \(n\). If \(b_s\) counts actual ordered pairs with true binary score \(s\), the binary sum factorization in §2 gives \(b_s\ll L\) on the positive tail and \(\sum_s b_s^2\ll L n^2\). Indeed \(4s=(x+y)((x+y)^2+3(x-y)^2+4\kappa)\), with \(s>0\). The number of binary owners whose score is zero modulo \(p\) is \(\le3E_p\): the residue adjacency is symmetric, each residue has at most three partner residues, and \(2d_rd_{r'}\le d_r^2+d_{r'}^2\). Thus the \(t=0\) cells cost at most \(L n^4\) in absolute mass, by Young's inequality \(\|b_{\rm zero}*b\|_2\le\|b_{\rm zero}\|_1\|b\|_2\). The cells \(z-t=0\bmod p\) have the same bound.

Remove source owners whose two marked binary blocks agree modulo \(p\) up to permutation and an overall sign. There are at most \(4 E_p^2\ll L n^2\) such owners: \(\sum_r d_rd_{\pm r}\le E_p\). At any fixed true score there are at most \(L n^2\) target owners by fixing two true roots and using the binary-score divisor bound. Hence this removal costs at most \(L n^4\). No other residue atoms need to be deleted.

For two linearly independent surviving residue rows, take their two-dimensional linear span over \(\mathbb F_p\). Its intersections with the two **nonzero** marked binary score levels have at most nine geometric points. Here are all cases.
* Rank zero of either block projection cannot meet the prescribed nonzero level. For rank one the projected ray hits its binary level at most three times. Each preimage is an affine line, and the other block projection maps it injectively to a line (the combined projection has rank two); the other binary level intersects it in at most three points. Indeed the plane cubic \(x^3+y^3+\kappa(x+y)=t\) is geometrically irreducible for \(t\ne0\): a line factor could only be \(x=-\omega y+c\) with \(\omega^3=1\); compared in \(y\), the quadratic coefficient forces \(c=0\), and the constant then forces \(t=0\).
* If both block projections are invertible, either the induced two plane cubics have at most nine common points by Bézout or their equations differ by a nonzero scalar. In the latter case write \(s=x+y,r=x-y\), \(F=(s^3+3sr^2)/4\). The linear terms force \(s'=c s\) since \(\kappa\ne0\), and the pure cubic terms give \(F(s',r')=cF(s,r)\). Write \(r'=\alpha s+\beta r\). Comparing \(sr^2,s^2r,s^3\), respectively, yields \(\beta^2=1,\alpha=0,c^2=1\). Thus the two blocks agree up to sign and swap on the entire plane. No surviving residue source can lie on this plane by the deletion.

Normalize the physical source residue law \(\mu_i\) by the original \(m_i\), possibly as a subprobability after deletion. Put \(\ell_i=\sum_{\mathbf r}\mu_i(\mathbf r)^2\). Three independent draws with replacement have probability \(O(\ell_i)\) to span dimension at most two. Any pair of proportional draws is charged by grouping into rays, each containing at most three codewords since the first score is nonzero. Otherwise choose the largest-weight draw among the three, say \(S\), fix \(P,S\) and use \(\mu(R)\le\mu(S)\); the remaining residue \(R\) belongs to their two-dimensional plane, and has at most nine possibilities. Bound the sum by \(9\sum_{P,S}\mu(P)\mu(S)^2\le9\ell_i\), up to the number of orderings. A true rank-at-most-two triple is always rank-at-most-two modulo \(p\), so the resulting number of physical triples is at most \(O(m_i^3\ell_i)\). The full fixed-native-residue collision has the decisive cost
\[
                        \sum_i m_i^2\ell_i\le E_p^4\ll L n^4:
\]
discarding true score and old mark leaves four independent raw residue equalities. This does not assert pair, triple, or generic distribution on the old mark.

## 5. Summation and remaining gap

For a fixed cell apply Hölder to the column sum of row indicators: if \(N_i\) is the count hitting one selected test, \(N_i^3\le m_i^2\) times the sum of common target degrees over ordered source triples. The at-most-24 generic targets, the exact radical exception and the true/pushed-down rank-at-most-two cases therefore give
\[
                      N_i\ll L m_i^{5/3}+O(m_i^2\ell_i^{1/3}).
\]
The last term is unnecessary for the pure case. Now
\[
 \sum_i m_i^{5/3}\le(\sum_i m_i)^{1/3} W_p^{2/3}\le n^{4/3} W_p^{2/3},
 \qquad
 \sum_i m_i^2\ell_i^{1/3}\le W_p^{2/3}(\sum_i m_i^2\ell_i)^{1/3}.
\]
Repeat for the bounded orientations and \(J\) tests. The positive-tail cost before marking is \(O_f(T^{7/8})\) by Hölder; before averaging over the old primes the exact integer mark collision costs \(L n^4\) per prime (binary fourth moment), and all other mark differences contribute only their divisor count. The same accounting gives \(W_p\ll LT/p+Ln^4\) typically, so (2)–(3) follow. Bounded physical weights are charged by absolute mass; no positivity of a substock is asserted.

For an actual third-point secant parameter \(h\ne0\), substitute \(V=z-\kappa\sum y_j\) in the literal cubic expansion. Its equation is \(S+((1-h)/h)R=0\) with \(S=3\sum x_jy_{\sigma(j)}^2-U-2V,\ R=3\sum x_j^2y_{\sigma(j)}-2U-V\). Therefore it has form (1), including the point at infinity. The parameter \(h=0\) has \(R=0\); it becomes \(S=0\) on reversing the source and target on that substock. That reversal is valid for a certified zero test because its affine coefficient becomes the fixed reversed \(S\), independent of the original source-dependent selection. No analogous reversal is claimed for an arbitrary nonfactorable menu.

The result rules out an exact early menu carrying a subpower proportion of the true marked excess in this family. It supplies no actual large nonzero tested signal, no lifting of old-prime modular menus to a small exact set, and no unrestricted \(n^5\) upper bound. The finite regression exercises the residue plane geometry and the determinant detector on true rows, not the asymptotic estimates.

## Finite regression receipt

[GitHub Actions run 49040945566, job 150846942977](https://github.com/Su-long-ai/math/actions/runs/49040945566/job/150846942977) passed on source `4dbca5a1c4c9f66c9ded75e20c7e3d0b68cf9771`. It checked 31,689 finite residue-plane incidences (including 8,626 with at least one rank-one block projection), 344 nonuniform atom fixtures, and a maximum observed finite plane size of nine. The independent actual integer enumeration tested 81,730 true marked words of which 4,896 use eight distinct roots, with 8,145 extra actual lifts over their residue representatives; it also checked 2,609 true rank-three no-infinity triples and 223 genuine radical-zero triples. None of these is an asymptotic estimate or a counterexample to the main theorem.
