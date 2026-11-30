# Resultant power classes with genuine adjacent cancellation: an actual-cell mean

Let \(A\subset[1,M]\) have \(n=|A|\), and let \(P\) be a fixed integral cubic. Use the fixed depressed coordinates from [triple-pair-product-powerclass-cuts.md](triple-pair-product-powerclass-cuts.md), and write \(F(T)=T^3+kT\). The actual depressed coordinates \(a,b,c,d\) (the image of the actual roots of a \(2+2\) block) are on the fixed one-sign tail and have polynomial height \(O_P(M)\); the sign of the whole tail can be reversed if desired. A finite head and repeated actual roots in the eight-variable application can be handled by the [usual cuts](exact-cubic-cut-and-complement.md). The block's score and resultant are
\[
 \ell=F(a)+F(b)-F(c)-F(d),\qquad
 R=(a-c)(a-d)(b-c)(b-d)\ne0 .
\]
In a split eight-variable equality, the two blocks are oriented to have the same score \(\ell\). Reversing all signs of a single block reverses \(\ell\) and leaves \(R\) unchanged. Fix any power \(m\ge2\) and write \(R=D V^m\), where \(D\) is a signed \(m\)-free integer and \(V>0\).

## The branch and the actual conclusion

Designate \(a\) as the center and \(b\) as its opposite same-side root, to be fixed as an actual anchor. Put
\[
 R_a=(a-c)(a-d),\qquad R_b=(b-c)(b-d),\qquad t=c+d-a .
\]
A prime is eligible for the mark at this center if
\[
 p\mid V,\qquad a\equiv c\equiv d\pmod p,\qquad b\not\equiv a\pmod p,\qquad
 F'(t)\not\equiv0\pmod p .
 \tag{1}
\]
Let \(q\) be any square-free product of eligible primes. Allow a square-free divisor \(r\mid\operatorname{rad}(|D|)\) whose primes also divide \(R_a\). Count the branch for which there exists such a mark with
\[
 q^m r\ \ge M .
 \tag{2}
\]
Changing the right-hand side to a constant multiple of \(M\), or to \(M^{1-o(1)}\) uniformly in the branch, is harmless (allow the corresponding subpower loss). One may choose the full eligible products to determine the branch, but there is no need to predict a list of its primes from \((\ell,D)\).

Let \(r_D(\ell)\) count the actual flagged blocks; the designated orientation can vary among the four centers, at constant cost. Then
\[
 \boxed{\ \sum_{D,\ell}r_D(\ell)^2\ll_{P,m,\eta}M^\eta n^5\ } .
 \tag{3}
\]
This is a full weighted mean for same-\(D\) pairs of marked blocks, at *every* density. In particular the two blocks may have different \(q\)'s, different adjacent-depth allocations, and different isolated actual roots \(b\). As usual by Cauchy–Schwarz, one can compare two separately controlled marked families; a bound for a single family does not automatically control comparison against an uncontrolled family.

The result also covers prescribed **unequal** class ratios: if \(R'/R\) is required to belong to a fixed list of \(J\) rational \(m\)-power classes, and both families are flagged, the upper bound is \(O(M^\eta J n^5)\). For each ratio, multiplication by that class permutes the canonical representatives \(D\), so apply Cauchy to (3) over the reindexed class and score labels. If the two signed \(m\)-free representatives have different signs but \(m\) is odd, signs can be kept as a separate finite mark; for each quotient class there are then at most two possible target representatives. This corollary does not manufacture a bounded ratio list for the unmarked problem.

## 1. Exact reflected-root identity and the pointwise cut

The four true roots give the identity
\[
 \ell = F(b)-F(t)+3(c+d)R_a .
 \tag{4}
\]
Indeed \(a+t=c+d\), so \(F(a)+F(t)-F(c)-F(d)
=3(c+d)(cd-at)=3(c+d)(a-c)(a-d)\). This does not require that \(t\) be an actual root.

At a prime \(p\mid q\), the factor \(R_b\) is a unit, so \(p^{m+v_p(D)}\mid R_a\) because \(R=DV^m\) and \(p\mid V\). Thus (4) gives
\[
 F(t)\equiv F(b)-\ell\pmod {p^{m+v_p(D)}} .
\]
The roots satisfying (1) have simple Hensel lifts. For \(p\mid r\) outside \(q\), (4) gives the same congruence modulo \(p\), with at most three roots even in singular reduction. The combined pitch is at least \(q^m r\), including at common primes of \(q,r\). At fixed \(b,q,D,\ell\), the admissible \(r\)'s are divisor-many even if chosen after seeing the triple. The resultant class fixes no extra actual roots, but the congruences give only \(O(M^\eta)\) candidates for \(t\) under (2).

For a fixed \(b,\ell,t\), the unknown signed triple \((a,-c,-d)\) has fixed score \(\ell-F(b)\) and fixed ordinary sum \(-t\). Its nonzero pair-sum product is \((a-c)(a-d)(-c-d)\), nonzero on the one-sign tail with \(R\ne0\). The identity for three signed cubes determines that product exactly, and ordered divisors recover the three signed pair sums, hence the actual triple. Consequently, for each fixed \(b,q,D,\ell\), the true fibre is \(O(M^\eta)\) on (2). Independently, at **any** fixed \(b,\ell\) the number of remaining true triples is \(O(M^\eta n)\): choose \(c\), and \(F(a)-F(d)=\ell-F(b)+F(c)\) is a nonzero binary difference, which is a divisor problem. Nonzero follows from the one-sign monotone tail and \(a\ne d\).

## 2. A weighted mean for moving composite cells at each fixed \(b\)

The fact that each fixed-\(q\) fibre above is small does not permit summing over all \(q\)'s at a label. To do so, retain actual cells as follows.

For every eligible \(p\mid q\) assign positive integers \(\alpha_p,\beta_p\) with \(\alpha_p+\beta_p=m\) such that
\[
 p^{\alpha_p}\mid a-c,\qquad p^{\beta_p}\mid a-d .
\]
These exist since both gaps are nonzero multiples of \(p\) and their product is divisible by \(p^m\). Use deterministic tie-breaking. The number of patterns at a given \(q\) is at most \(m^{\omega(q)}=M^{o(1)}\). The required modulus of each of \(a,c,d\) is, respectively, the product over \(p\mid q\) of \(p^{\max(\alpha_p,\beta_p)},p^{\alpha_p},p^{\beta_p}\). In any counted tuple the other two actual roots determine the residue for the unknown role: at \(a\) use the neighbor with larger depth, and at \(c,d\) use \(a\). This is true even when the larger depth switches edges from prime to prime.

For each actual triple assign as its mark \(B\) a role-cell of **maximal actual size** among its three cells, also recording \(q\) and the depth pattern. Write \(m_B\) for this size. Keep \(b\) fixed, and let \(r_B(D,\ell)\) count these actual triples at the label; \(W_B=\sum_{D,\ell}r_B(D,\ell)\) is their total mass. The pointwise assertion above gives \(\sup_{D,\ell}r_B(D,\ell)\ll M^\eta\), with no need to include \(r\) in \(B\).

There are two complementary divisor budgets.

* At each fixed label \((D,\ell)\) for which \(B\) is active, every actual \(x\) in its marked cell satisfies \(x\equiv t\bmod q\), since all three cluster roles are congruent to \(t=c+d-a\) there. Hence \(q\mid F(b)-\ell-F(x)\). Apart from the at most three roots with \(F(x)=F(b)-\ell\), a fixed actual \(x\) therefore supplies divisor-many \(q\)'s. The depth patterns contribute a subpower factor, and the role-cell is determined by \(x\) and these data. For marks with \(m_B\ge7\) the exceptional roots are at most half the cell, so
  \[
     \sum_{\substack{B\ {\rm active\ at}\ (D,\ell)\\m_B\ge7}}m_B
       \ll M^\eta n.
  \]
* Across the labels, fix an actual \(x\in B\) in its marked role and an actual \(z\) in one specified other cluster role. The third cell is determined and has size at most \(m_B\) whenever the tuple was assigned to \(B\). Also \(q\mid x-z\), and \(x-z\ne0\) on the actual distinct-root branch. Thus \(W_B/m_B\) is bounded by the number of these actual distinct pairs. Summing over \(B\), each actual pair gives only divisor-many \(q\), subpower patterns, and then a determined marked cell. Therefore \(\sum_B W_B/m_B\ll M^\eta n^2\).

For marks with \(m_B<7\), simply choose two of the three actual roots, enumerate \(q\) from their nonzero actual gap, then the depth patterns, and complete in the bounded third cell. Their total actual mass is \(O(M^\eta n^2)\). The unrestricted \(O(M^\eta n)\) fixed-\(b,\ell\) score fibre from §1 puts their weighted energy at \(O(M^\eta n^3)\).

For the larger marks, weighted Cauchy at each label followed by the small fixed-cell fibre gives
\[
 \sum_{D,\ell}\left(\sum_B r_B(D,\ell)\right)^2
 \ll M^\eta n\sum_B\frac{\sum_{D,\ell}r_B(D,\ell)^2}{m_B}
 \ll M^\eta n\sum_B W_B/m_B
 \ll M^\eta n^3.
 \tag{5}
\]
This is an actual endpoint argument; no intersection bound between the moving moduli \(q\), no separation of these moduli, and no uniformity of the actual cells is assumed. Finally sum the \(\ell^2\) norms in (5) by Minkowski over the at most \(n\) actual \(b\)'s, and over the constant number of orientations. The squared norm is \(O(M^\eta n^5)\), proving (3).

## 3. Intrinsic sufficient condition without choosing a center in advance

For each of the four roots \(i\) regarded as center, let \(R_i\) be its product of two incident cross gaps and \(q_i\) the product of all its eligible primes in (1), with its other same-side root isolated. Put
\[
 r_i=\operatorname{rad}(\gcd(|D|,|R_i|)),\qquad Q_{\rm adj}=\prod_{i=1}^4q_i .
\]
An eligible prime has a unique center: its three-root residue cluster has a unique root on the one side of the split, with the other root of that side isolated. Also every prime of \(\operatorname{rad}(|D|)\) divides at least one cross gap and thus is counted in \(r_i\) at both endpoints of that gap. Consequently
\[
 \prod_{i=1}^4 (q_i^m r_i)\ \ge Q_{\rm adj}^m\,\operatorname{rad}(|D|)^2 .
\]
Therefore \(Q_{\rm adj}^m\operatorname{rad}(|D|)^2\ge M^4\) suffices for some orientation to meet (2). In particular \(\operatorname{rad}(|D|)\ge M^2\) suffices even with no eligible regular cancellation primes. If all four center pitches are below the threshold, this argument does not bound the remaining same-class branch. Primes dividing two disjoint cross edges are not counted by (1). The critical extension below addresses some of the other missing primes. Nothing here controls arbitrary unequal-class pairs without a comparison restriction.


## 4. Critical adjacent primes, with the cubic ramification when \(k=0\)

At the same center, also allow a square-free product \(q_0\) of primes with the first three properties of (1) but \(F'(t)\equiv0\bmod p\). Exclude the fixed primes dividing \(6k\) when \(k\ne0\) and the primes dividing \(6\) when \(k=0\). All conditions remain on actual cross gaps. For \(e_p=v_p(D)\) put
\[
 \mathcal P(q,q_0,r)
 =\prod_{p\mid q}p^{m+e_p}
  \prod_{p\mid q_0}p^{\lceil(m+e_p)/s\rceil}
  \prod_{\substack{p\mid r\\p\nmid qq_0}}p,\qquad
  s=\begin{cases}2& k\ne0,\\3& k=0.\end{cases}
\]
Here \(r\) has the same definition as above. The same conclusion (3) holds on the branch \(\mathcal P(q,q_0,r)\ge M\), or with \(M^{1-o(1)}\) as before. In particular the original regular criterion remains available independently.

To check the critical pitch, put \(T=F(b)-\ell\) and \(N=m+e_p\). As before \(R_b\) is a unit and \(p^N\mid R_a\), so \(F(t)\equiv T\bmod p^N\). If \(k\ne0\), at a critical residue \(t_0\bmod p\) the derivative \(3t_0^2+k\) vanishes but \(t_0\) is a unit, so \(F''(t_0)=6t_0\) is also a unit. Lift \(t_0\) to the unique \(p\)-adic critical point \(t_c\) in this residue. Then
\[
 F(t)-F(t_c)=3t_c(t-t_c)^2\left(1+\frac{t-t_c}{3t_c}\right).
\]
For \(t\equiv t_c\bmod p\), the last factor has a unique square root \(u(t)\equiv1\bmod p\), by simple Hensel lifting. The variable \(w=(t-t_c)u(t)\) is an isometric bijection on the residue-class congruence systems: for \(t,t'\) there, \(u(t)-u(t')\) has the same valuation as \(t-t'\), by subtracting their squares and dividing by the unit \(u(t)+u(t')\). In \(w(t)-w(t')\) the leading term \((t-t')u(t)\) has that valuation and the other term \((t'-t_c)(u(t)-u(t'))\) has strictly larger valuation. This gives injectivity modulo every power of \(p\), hence the stated bijection by the finite cardinalities. The problem reduces to \(w^2\equiv (T-F(t_c))/(3t_c)\bmod p^N\). If the right side vanishes modulo \(p^N\), \(w\equiv0\bmod p^{\lceil N/2\rceil}\). Otherwise its valuation must be \(2h<N\); writing \(w=p^h u\) with \(u\) a unit gives at most two simple unit square-root classes, with pitch \(p^{N-h}\ge p^{\lceil N/2\rceil}\) on \(w\) and hence on \(t\). There are only boundedly many original critical residues.

For \(k=0\) do not use the quadratic expansion at zero. The congruence is exactly \(t^3\equiv T\bmod p^N\). A zero right side gives pitch \(p^{\lceil N/3\rceil}\). Otherwise, if \(v_p(T)=3h<N\), unit cubing after \(t=p^h u\) gives at most three classes of pitch \(p^{N-2h}\ge p^{\lceil N/3\rceil}\); the other valuations give no solution. Thus the claimed exponent \(s=3\), rather than \(s=2\), is the uniform critical bound in the pure-cube case.

For fixed actual \(b\), discard the finitely many scores with \(-4k^3-27(F(b)-\ell)^2=0\); their energy is \(O(M^\eta n^2)\) by the unrestricted fixed-\(b,\ell\) fibre. Also remove the fixed finite actual cluster roots where \(F'(x)=0\), at total mass \(O(n^2)\) times the same \(O(M^\eta n)\) fibre. Every other critical marker satisfies
\[
 q_0\mid -4k^3-27(F(b)-\ell)^2,\qquad
 q_0\mid F'(a),F'(c),F'(d).
\]
The first follows from a repeated root of \(F(t)-T\) modulo \(p\); the second uses \(a,c,d\equiv t\) there. Consequently at each nonexceptional label there are divisor-many \(q_0\)'s. At fixed \(q_0\) use the actual subuniverse \(A_{q_0}=\{x:q_0\mid F'(x)\}\), of size \(n_{q_0}\). Actual derivative divisors give \(\sum_{q_0}n_{q_0}\ll M^\eta n\).

Now run §2 with the **regular** cells only, using their maximum sizes measured in \(A_{q_0}\). The per-label weight budget is \(M^\eta n_{q_0}\), the actual pair budget is \(M^\eta n_{q_0}^2\), and every fixed regular cell at label \((D,\ell)\) has at most \(M^\eta\) lifts by the combined pitch \(\mathcal P(q,q_0,r)\). Tiny cells are handled with the \(O(M^\eta n_{q_0})\) unrestricted score fibre, since its chosen third root must also be in \(A_{q_0}\). Hence the weighted energy at fixed \(b,q_0\) is \(O(M^\eta n_{q_0}^3)\). Cauchy at each label over its divisor-many \(q_0\)'s, followed by \(\sum n_{q_0}^3\le(\sum n_{q_0})^3\), gives \(O(M^\eta n^3)\) at fixed \(b\). Minkowski over \(b\) gives (3), as before. The thresholds for both the old regular-only branch and this critical branch are sufficient conditions, not forced properties of arbitrary blocks.

## 5. Independent intrinsic mass cut, even without any class comparison

The following requires no resultant class relation between the two blocks. For one actual block let \(\mathcal P_2\) be the set of primes dividing at least two of its four nonzero cross gaps. For a vertex \(i\) of its bipartite cross-gap cycle define
\[
 Q_i=\prod_{p\in\mathcal P_2}p^{\max\{v_p(u): u\text{ is one of the two cross gaps incident to }i\}},
 \qquad \Xi=\prod_{i=1}^4 Q_i .
\]
Given \(B\ge1\), the total mass of actual blocks with \(\Xi\ge B\) is
\[
 O_{P,\eta}\big(M^\eta n^3(1+M/B^{1/4})\big).
 \tag{6}
\]
Consequently the exact eighth-moment subcount when even one block is flagged is
\[
 O_{P,\eta}\big(M^\eta n^5(1+M/B^{1/4})\big)
 \tag{7}
\]
for arbitrary equal or unequal resultant classes. In particular \(B\ge M^{4-o(1)}\) gives the target \(n^5\) scale. At \(n\asymp\sqrt M\), \(B\ge M^{2+\delta}\) gives a fixed saving below \(n^6\) for every fixed \(\delta>0\).

For (6), choose the unknown vertex \(i\) with \(Q_i\ge B^{1/4}\), and expose the other three actual roots. Every \(p\in\mathcal P_2\) divides the product of their three pair differences: if a qualifying vanishing cross gap does not involve \(i\), it itself is a known difference; otherwise two such gaps are incident to \(i\), so subtract them to get the difference of their known endpoints. The exposed product is nonzero by actual distinctness and has polynomial height. Also \(Q_i\) divides the lcm of the two actual incident gap magnitudes, so \(Q_i\ll_P M^2\). Uniformly for a fixed polynomial-height nonzero integer \(H\), the number of such \(Q_i\)'s supported on primes of \(H\) is subpower: for any fixed \(0<\sigma<1\),
\[
 \#\{Q_i\ll_P M^2:\operatorname{rad}(Q_i)\mid H\}
 \ll_P M^{2\sigma}\prod_{p\mid H}(1-p^{-\sigma})^{-1}
 =M^{2\sigma+o(1)}.
\]
Here the logarithm of the product is \(O_\sigma(\sum_{j\le C\log M}j^{-\sigma})=o(\log M)\), and \(\sigma\) can be arbitrarily small. At each prime of \(Q_i\), choose which of the two known neighbors gives the maximal depth, at subpower cost. The unknown root is then in one CRT residue modulo \(Q_i\), giving \(O_P(1+M/Q_i)\) candidates. This proves (6) while retaining actual endpoint membership. For (7), each first flagged block fixes the other's score. Choosing one actual endpoint on each side of the other block leaves an exact nonzero binary difference, of divisor-many representations on the monotone tail.

To relate this criterion to the power carry, write the four individual nonzero gaps as \(u_j=e_j t_j^m\) with \(e_j\) signed \(m\)-free. If \(R=DV^m\), define the positive carry \(C\) by \(\prod_j|e_j|=|D|C^m\). Each \(p\mid C\) belongs to \(\mathcal P_2\). For each such prime the sum of the maximal incident depths over four vertices is at least the sum of the four gap depths (each maximum is at least the average of the two incident depths). Hence \(\Xi\ge C^m\). This can be stronger phase by phase: exactly two adjacent vanishing edges of depths \(\alpha,\beta\) contribute \(\alpha+\beta+\max(\alpha,\beta)\); two disjoint vanishing edges contribute \(2(\alpha+\beta)\). For \(m=3\), a prime of the carry at exactly two adjacent edges has carry exponent one and total gap depth at least three, so its weight exponent in \(\Xi\) is at least five. If the product of these adjacent carry primes alone is \(C_{\rm adj}\), then \(\Xi\ge C_{\rm adj}^5\): \(C_{\rm adj}\ge M^{.8-o(1)}\) gives a target-scale estimate without any class comparison, and \(C_{\rm adj}\ge M^{.4+\delta}\) gives a fixed saving below \(n^6\) at the critical density. These are sufficient intrinsic mass criteria, not general restrictions forced by a collision.

## 6. Dropping the class label entirely at a large adjacent pitch

There is a direct strengthening when the known pitch does not need (operatorname{rad}(|D|)). In the regular-only argument require (q^mge M) and discard (D) as a label. For fixed (b,q,ell), the actual eligibility (pmid V) shows just as before that (p^mmid R_a); knowing (D) is not needed to use this weaker numerical depth. The pointwise bound of §1 now holds for fixed (b,q,ell). Both incidence budgets of §2 use only (b,ell), so the same weighted argument bounds the exact unlabelled score mean of this flagged subfamily by (O(M^eta n^5)) after summing over (b) and center. Consequently if both four-blocks independently meet such a threshold, their equal-score pairs cost (O(M^eta n^5)), **without any constraint at all on their relative resultant classes or on the intersection of their cancellation supports**.

For regular and critical primes together it suffices that (q^m q_0^{lceil m/sceil}ge M) with the same (s) as in §4. Fix (b,ell), enumerate critical (q_0) from the discriminant, and perform the same derivative-subuniverse weighting with effective pitch computed at (N=m), again without (D). One may also include an auxiliary square-free factor (rmid R_a) whose support is supplied in a nonzero known polynomial-height integer of ((ell,b)). Enumerate (r) at the fixed score and anchor and multiply the pitch only by its part outside (qq_0); common primes must not be counted twice. These criteria give a true class-free cut for two independently flagged blocks. If only one side meets the pitch threshold, mixed Cauchy yields (O(M^eta n^{5/2}E_8(A)^{1/2})), so it is negligible in a genuine (n^{5+delta}) violation after choosing the internal exponent sufficiently small.
