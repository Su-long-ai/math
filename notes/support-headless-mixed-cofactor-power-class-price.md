# Headless pricing of mixed power classes of actual matched cubic cofactors

**The unrestricted fifth-power cubic eighth-moment bound is open.** This is an absolute count for arbitrary early menus of mixed true cofactor classes, and a resulting positive statement on the entire original excess. It does not assert that the early menus cover the excess. This differs from a decoder given three actual cofactor or CRT names: none of those names is supplied.

Let \(X\) be an \(n\)-point integer set and \(F(Z)=aZ^3+bZ^2+cZ+d\) an integer cubic, \(a\ne0\). Assume the input and coefficient heights are polynomial in \(n\); more generally write \(L=H^{o(1)}\) for a polynomial ambient bound \(H\) on the quantities used. Let
\[
 T=\#\{(x_1,\ldots,x_4,y_1,\ldots,y_4)\in X^8:
                    \textstyle\sum_i F(x_i)=\sum_i F(y_i)\}.
\]
Choose any fixed perfect matching of the actual four positive and four negative slots, relabelled as \((x_i,y_i)\). Put
\[
 S_i=F(x_i)-F(y_i),\qquad Q_i=a(x_i^2+x_iy_i+y_i^2)+b(x_i+y_i)+c.
\]
Use the original integer octets, not separately drawn pairs. Fix \(Y\ge1\) with \(|Q_i|\le Y\), or a smaller bound for the one chosen active cofactor only. Name the two actual complete chords \(i=1,2\), a four-root prefix \(E\). The exact level of the two unseen chords is \(C=-S_1-S_2=S_3+S_4\). Work on the true nonzero chart \(C\ne0\), all \(S_i\ne0\). The excluded mass is \(O(L(n^4+n^2\sqrt T))\), and is negligible on \(T\ge n^{5+\delta}\). No least-counterexample condition is needed for the main count.

## 1. Exact mixed-word and rational-forecast counts with only four known roots

Fix an integer \(\ell\ge2\). A nonzero rational power class means a class in \(\mathbb Q^\times/\mathbb Q^{\times\ell}\). Given \(E\), allow an arbitrary menu of \(J\) classes of the *single mixed word*
\[
                         Q_1^{e_1}Q_2^{e_2}Q_3^{e_3}Q_4^{e_4},
 \qquad \gcd(e_3,\ell)=1.
\]
The exponents may also be chosen per menu entry by \(E\), with only their residues mod \(\ell\) relevant. If the unit exponent is instead on \(Q_4\), interchange the two still-unseen chords. Then the total number of actual hits is
\[
                              \boxed{\, L J n^4 Y^{1/\ell}\,}.       \tag{1}
\]
In particular this pays one bounded menu below \(n^5\) whenever \(Y\le n^B\) and \(\ell>B\). It reads neither a real fifth root nor the value, factorization, or prime support of \(Q_4\).

The first observation is the exact integer divisibility
\[
                              \gcd(Q_3,Q_4)\mid C,
\]
not merely a congruence after the two hidden heads are exposed: \(C=(x_3-y_3)Q_3+(x_4-y_4)Q_4\). Absorb the known \(Q_1,Q_2\) into the forecast. At every \(p\nmid C\) whose forecast valuation is \(w_p\pmod\ell\), a nonzero valuation remainder in \(Q_3\) must equal \(e_3^{-1}w_p\); alternatively the same prime remainder may belong to \(Q_4\). If the set of which prime belongs to \(Q_3\) is not specified, enumerate its subsets. Only primes of **nonzero forecast residue** can occur in this enumeration. A realized normalized forecast has polynomial height after taking the fixed exponent residues and removing \(\ell\)-powers, hence only \(L\) subsets are needed. Unrealized predictions with a normalized representative larger than the uniform realization bound give no hits and can be discarded. At primes of \(C\), each valuation modulo \(\ell\) has only \(\ell\) choices, contributing another \(L\). Signs cost at most two. Thus there are only \(L\) possible complete \(Q_3\) power classes *once the mixed class is forecast*. In an integer class with positive canonical kernel \(k=\prod p^{v_p(Q_3)\bmod\ell}\), one has \(|Q_3|=k u^\ell\), \(u\ge1\), giving at most \((Y/k)^{1/\ell}\) values.

Each exact \(Q_3\), without either head, has only \(L\) actual chord lifts. Indeed set \(U=3ax_3+b,\ V=3ay_3+b\) and let \(\zeta^2+\zeta+1=0\). Then
\[
 U^2+UV+V^2=N_{\mathbb Q(\zeta)/\mathbb Q}(U-\zeta V)
                      =9aQ_3+3(b^2-3ac).
\]
If the norm is zero then \(U=V=0\) is the sole pair. Otherwise the number of ideals of that norm in the fixed quadratic field is bounded by its divisor function, and each principal ideal has only six generators. An exact norm can be negative only if there are no lifts. Once that one chord is read, the final physical score \(C-S_3\ne0\) gives \(L\) exact chord lifts: enumerate its signed divisor \(x_4-y_4\), then solve the remaining nonconstant quadratic in \(y_4\). Summing the true four-root prefixes proves (1).

**Nonlinear variation on one unseen cofactor.** The same bound holds if \(E\) instead names a bounded-degree, polynomial-height rational function \(R_E(W)\) and a power class of \(R_E(Q_3)\), provided there is a rational finite point \(u/v\), \((u,v)=1,v>0\), at which the zero/pole order of \(R_E\) is prime to \(\ell\). Count only evaluations where \(R_E(Q_3)\) is finite and nonzero. Write \(R_E=(vW-u)^r U_0(W)/V_0(W)\) times a rational constant, with the two integer residual polynomials coprime to \(vW-u\). Outside the prime support of the two nonzero resultant integers and the coefficient denominator, the valuation of \(R_E(Q_3)\) is just \(r\,v_p(vQ_3-u)\). Thus after \(L\) early-prime residue choices a realized forecast pins an \(\ell\)-class of \(vQ_3-u\). Its integer values equal \(\pm k w^\ell\), \(w\ge1\), in an interval of length \(2vY\); \(\gcd(k w,v)=1\). Each \(w\) is in one of \(L\) residue classes modulo \(v\) by \(k w^\ell\equiv \mp u\bmod v\). For fixed \(\ell\) the count of such unit root classes is \(O_\ell(1)\) per prime power (translate by one solution to the kernel of the \(\ell\)-power map in the group of units). The real \(w\)-interval has length \(O((vY/k)^{1/\ell})\), so the total is
\[
                  \ll L\left(1+(Y/k)^{1/\ell}v^{1/\ell-1}\right)
                  \ll L Y^{1/\ell}.
\]
This includes every nonconstant Möbius recalibration of the physical cofactor. It does **not** apply to a general rational function having only nonrational branch sites, or allow an arbitrary dependence on the other unused chord in this nonlinear variant. Finite zeros and poles themselves cost \(L\) per prefix by direct norm lookup.

## 2. The whole allowed prime support may be known early instead

Let \(\mathcal S(E)\) be any roster of uniformly \(o(\log n)\) primes, readable from the actual four-root prefix and otherwise arbitrary. Enlarge it by the prime factors of \(6a C S_1S_2\), still uniformly \(o(\log n)\) primes on the nonzero chart. Define two different actual quantities for chord 3:
\[
 \begin{split}
 U_\ell&=\prod_{p\notin\mathcal S(E)}p^{v_p(Q_3)\bmod\ell},\\
 R_\ell&=\prod_{\substack{p\notin\mathcal S(E)\\\ell\nmid v_p(Q_3)}}p .
 \end{split}
\]
The absolute number of physical records with \(U_\ell\le R\), respectively \(R_\ell\le R\), is at most
\[
             L n^4 Y^{1/\ell}R^{\,1-1/\ell},
             \qquad L n^4 Y^{1/\ell}R.                             \tag{2}
\]
For the first, the unknown factor of the full integer kernel supported on \(\mathcal S(E)\) has only \(L\) possibilities: if \(r=o(\log n)\), the number of size-\(H^{O(1)}\) integers on \(r\) prime names is bounded by \(\binom{O(\log n)+r}{r}=L\). For each positive outside kernel \(u\le R\) use \(L(Y/u)^{1/\ell}\) exact cofactor choices and sum \(u^{-1/\ell}\). For the second, enumerate the actual squarefree radical \(r\le R\) (at most \(R\) choices) and include its support in the early roster for the kernel enumeration. Since \(r\le Y\) on any hit, this adds only \(O(\log n/\log\log n)\) names. In particular neither estimate pays a simultaneous menu in the two unseen norms. If instead every prime outside the roster with \(v_p(Q_3)>0\) is included in the radical, the even simpler bound for that radical to be \(\le R\) is \(Ln^4R\), with **no** \(Y^{1/\ell}\) loss: after naming the radical the entire integer cofactor is supported on the resulting roster. These estimates apply also to admissible indicators that are a subset of the stated event; no weight renormalization is used.

**Positive original consequence.** Suppose \(T\ge n^{5+\delta}\) and \(Y\le n^B\), with \(B,\delta>0\) fixed. For any \(0<\eta<\delta\), choose a sufficiently large fixed prime \(\ell\) and then a sufficiently large fixed \(K\), with \(B/\ell,B/K<\eta/4\). By (2), the true \(R_\ell\) exceeds \(n^{1+\delta-\eta/2}\) outside an \(O(Tn^{-\eta/4+o(1)})\) original exception. Discard its primes with \(v_p(Q_3)\ge K\): their product is at most \(Y^{1/K}\). The remaining **squarefree physical modulus** exceeds \(n^{1+\delta-\eta}\), consists of primes where the cofactor valuation is nonzero mod \(\ell\) and \(1\le v_p(Q_3)<K\), and no prime of it divides *any of the other three matched score differences*. For the two named chords, this is the inclusion of \(S_1S_2\) in the early exclusions. For the last hidden chord it is \(S_4\equiv C\not\equiv0\pmod p\), since \(Q_3\mid S_3\). A finite union of the bad-weight bounds yields such a modulus for **all four** matched chords simultaneously, with mutually disjoint prime support, and simultaneous existence for each of the finitely many original perfect matchings. This does not assert that a packet is shared by different matchings, or that it excludes collisions along all cross edges outside its own matching.

On the regular **least uniform affine-height counterexample** of [27a5323a](https://github.com/Su-long-ai/math/blob/27a5323af934b3cf1fa7c61b6b4cd29b6a136a08/checkpoints/original-uniform-general-cubic-critical-denominator-descent.md), one may also keep only simple, fully split primes in these squarefree packets. For \(p\nmid6a\) there are three field roots counted with multiplicity since \(p\mid Q_3\): the physical \(h=x_3,z=y_3\) and their third Vieta root. If \(h=z\pmod p\), then \(F'(h)=F'(z)=0\). If \(h\ne z\) and, for example, \(h\) is repeated, then \(F'(h)=0\) and the discriminant of \(Q(Z,z)\) vanishes, i.e. \(S_F(z)=3a^2z^2+2abz+4ac-b^2=0\pmod p\). The reversed repeated-root case interchanges \(h,z\). Thus all bad primes belong to the union of the two actual coprime-to-\(a\) critical gcd supports \(\gcd(F'(h),F'(z)S_F(z))\) and its swap. On the regular stock the product of these removed primes is at most \(n^{2u}\) for any sufficiently small fixed \(u>0\). Leave slack in the preceding choices to absorb it. In the fixed pure model the same step uses the small true two-endpoint gcd of [c99dfec0](https://github.com/Su-long-ai/math/blob/c99dfec0/checkpoints/original-pure-minimal-two-slot-denominator-descent.md) outside 2,3. Simple lifting to any of the full cofactor valuations is then immediate. No change of the eight records or interchange with an old lag prime is made.

## 3. Zero costs, reproducibility, and boundary of the result

Any nonzero score difference has \(L\) chord lifts by the signed-divisor quadratic argument, while zero has \(O(n)\) lifts since a cubic has bounded fibers. Hence \(E_4\ll Ln^2\), fixed \(C=0\) in the chosen cut contributes \(E_4^2\), and any matched score zero contributes \(O(nE_6)\ll Ln^2\sqrt T\) by Cauchy. This accounts for the nonzero chart before making any prime or class forecast.

[Exact regression](https://github.com/Su-long-ai/math/blob/29c7ce698fa15bc2450ec97d599480dacfc5a1e7/experiments/check-headless-mixed-cofactor-power-classes.js): seven genuine integer cubics including negative leading coefficient, 6,727 norm identities with three zero norms, 1,085 distinct-root scalar octets, 4,338 headless/final-chord receipts, 72,064 mixed valuation checks, and 17,352 radical checks with \(\ell=2,3,5,7\). This tests algebra, allocation and actual lifts, not the asymptotic power. The half-hidden mixed-class price here is different from the [all-port two-prime parity sieve](https://github.com/Su-long-ai/math/blob/d57a1a139818fea9b5e6755c1995a5d806e269f5/notes/original-rational-squareclass-independence-on-the-eight-roots.md), and it does not reprove the [sixteen simultaneously assigned full-valuation packets](https://github.com/Su-long-ai/math/blob/02457d1c7fcccf23779733c7e77ebf610fb44843/checkpoints/original-sixteen-coprime-physical-chord-packets.md). The lower \(n^{1+\delta-\eta}\) concerns a squarefree product in one entire matching, not the previous nine-edge bound relative to each mate’s raw range. At \(M\simeq n^2\) it need not exceed the raw range. There is no argument that the actual unseen cofactor classes occupy a short menu, or that this large unassigned radical by itself prices the unrestricted moment. The small-conductor dyadic ternary problem in [Flatseafly’s fc45922a](https://github.com/Flatseafly/CubicMomentResearch/commit/fc45922a8c6fbc7b4c40850b58db27604ee4909e) is a different, still conditional route.
