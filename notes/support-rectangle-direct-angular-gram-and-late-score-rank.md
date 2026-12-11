# Same private rectangle: a direct angular Gram and low-rank score receivers

The unrestricted scalar eighth-moment target is open. This note uses the same physical row and column population, complex band cut, ordinary prime, and positive four-score weights as the [native angular rectangle](support-rectangle-active-score-angular-phase.md). It does not compare independent winners. A direct PSD test gives a signed Fourier coefficient of the actual **single-angle** high-band measure at the exact native row difference, on the full private 16-root rectangles. It is different from a lower on the autocorrelation coefficient \(\widehat C(k)\); it does not give a two-angle intersection at this same angle.

## 1. The direct Gram, without reflecting the alphabet

Write \(F=F_A\), \(G=1_E F^4\) for the same genuine band, \(H=|G|=1_E|F|^4\), \(D=\int H\asymp T_E/V^4\). Assume throughout the original pruned native rectangle population: \(c\ne0,\ p\mid c\), row cells are genuine lower binary scores \(\alpha_x\bmod p\), the column shore is not residue-restricted, and all four genuine edge scores \(s_{xy}=c+\alpha_x+\beta_y\) are active. On these edges \(|\widehat G(s_{xy})|\ge g\) and \(a_{s_{xy}}=|\widehat G(s_{xy})|/r(s_{xy})\) lies within subpower factors of one. Here \(g=K_s/L\) when the true active score multiplicity is at least \(K_s\). The notation \(L=M^{o(1)}\) may change between occurrences. Subpower proof losses can always be absorbed by the explicit fixed-power margins below.

In the Hilbert space \(L^2(H\,d\theta)\), take
\[
 \phi_x(\theta)=e(\alpha_x\theta),\qquad
 \psi_y(\theta)=\frac{G(\theta)}{H(\theta)}e(-(c+\beta_y)\theta).
\]
The quotient on the null set of \(H\) is immaterial. With the inner product linear in the second entry, both norms squared are \(D\), and
\[
 \langle\phi_x,\psi_y\rangle=\widehat G(s_{xy}),\qquad
 \langle\phi_x,\phi_{x'}\rangle=\widehat H(\alpha_x-\alpha_{x'}).
\]
The mixed first equality matters: the argument neither asserts positivity of \(\widehat G\) nor replaces it by \(\widehat H\) at the sixteen-root rectangle's four actual edge scores. No symmetry of \(A\) or \(E\) is used.

For each two **actual** columns \(y_1,y_2\) in each actual row cell, let \(X\) be precisely their common active rows. Define
\(w_x=a_{s_{xy_2}}^2\) and \(\eta_x=\widehat G(s_{xy_1})/|\widehat G(s_{xy_1})|\).
Cauchy--Schwarz against \(\psi_{y_1}\) gives
\[
 \sum_{x,x'\in X} w_xw_{x'}\bar\eta_x\eta_{x'}
                 \widehat H(\alpha_x-\alpha_{x'})
   =\left\|\sum_{x\in X} w_x\eta_x\phi_x\right\|^2
   \ge \frac{g^2}{D}\left(\sum_{x\in X}w_x\right)^2. \tag{1}
\]
In particular the second-column weight at a rectangle is exactly the previous
\(\omega_R=a_{s_{xy_2}}^2 a_{s_{x'y_2}}^2\). Its additional unit gauge is determined by the two first-column coefficients before any angular numerator is chosen. It is not inferred from the sign of a different native mode.

Sum (1) over the real cells and ordered columns. Initially this includes homomorphisms. On dense cells of size \(q_{c,i}\times q_c\), bad opposite rows (including weighted diagonal, shared raw roots, or repeated score) cost \(Lq_{c,i}q_c^2\) choices; bad opposite columns cost \(Lnq_{c,i}^2q_c\). This is also valid for any fixed forbidden actual root or antipode per already-read root: in a row cell the other member's score residue is known, hence recovered by the actual \(p\)-injective root roster; the remaining binary score is exact and off center. The equalities among the four edge scores determine one exact row or column score and cost the same. Adjacent overlaps are excluded in the original edge mask. If additionally requiring the previous many-common-column row filter, use a smaller density cutoff: rows with common-column degree below \(\varepsilon_1 q_c\) cost at most \(\varepsilon_1^2 q_{c,i}^2q_c^2\); no such filter is needed for (1).

The dense-cell homomorphism count is \(\gg L^{-1}q_{c,i}^2q_c^2\). For a larger chosen gap-size threshold \(Q_c\), also prune each retained \(c\)'s row cells below \(q_c/(Lp)\): their total potential edges cost at most \(q_c^2/L\) before choosing the subpower loss. Since \(q_c\ge Q_c/L\), \(q_{c,i}\ge Q_c/(LP)\), and every signed summand in (1) is bounded in modulus by \(\omega_R D\), these deletions are negligible if
\[
      (g/D)^2\gg L(P+n)/Q_c . \tag{2}
\]
This is a *relative* proper/self gate. Merely knowing the unweighted bad fraction is \(o(1)\) would not suffice. At the original natural thresholds \(Q_c=K_s=T_E/(Ln^4)\), \(P=n^{1+\sigma}\), condition (2) is satisfied with a fixed-power margin when \(8(1-\log_n V)<\delta-\sigma\). It includes every fixed excess for a near-full band and all dominant bands when \(\delta>2/3\) and \(\sigma\) is taken sufficiently small. If \(K_s\) is larger, the explicit condition (2) is stronger than this uniform amplitude formulation.

On the **remaining** actual private rectangles, putting \(k_R=\alpha_x-\alpha_{x'}\ne0\) (either orientation is immaterial) and \(R_\omega=\sum_R\omega_R\), we therefore have
\[
 \operatorname{Re}\sum_R\omega_R\bar\eta_x\eta_{x'}\widehat H(k_R)
                \gg R_\omega\, g^2/D . \tag{3}
\]
These are the same literal four original edges at each counted rectangle. The two rows by themselves also form a real signed-score word: the two shores \(L_{x'}-L_x\) and \(U_{x'}-U_x\), in score notation, both equal \(-k_R\). The original four-plus-four equality is obtained by moving the two negative binary pairs to the opposite shores; no new or reflected raw root is required.

In particular the \(1/p\)-periodic real sum
\(\Gamma(\theta)=\sum_R\omega_R\bar\eta_x\eta_{x'}e(-k_R\theta)\)
is \(\gg R_\omega(g/D)^2\) on a subset of the **original** band \(E\) of positive measure \(\gg |E|(g/D)^2\). This follows by integrating against \(H\) in (3), using \(|\Gamma|\le R_\omega\), and \(H\asymp V^4\) on \(E\). The same proof avoids any real angle set of measure \(o(|E|(g/D)^2)\). This is one actual common angle, not a claim of two distinct high angles at the same previously chosen displacement or of a rational unit numerator. In the tensor-square alternative, the first-column phase can be replaced by the phase of the *product* of both original row coefficients, with complex conjugation on the second. The row Gram is then \(|\widehat H(k_R)|^2\), all four original phases enter, and the proper gate has \((g/D)^4\) in place of \((g/D)^2\).

## 2. Matched upper and the exact fixed-row-lag histogram

For overheight-free Fourier normalization, \(\|H\|_2^2=T_E\). Its polynomial variation (finite hard dyad of finite trigonometric degree) gives a negligible high-frequency squared tail; direct divisors on the rest give, at typical ordinary \(p\),
\[
       \sum_{p\mid u,\ u\ne0}|\widehat H(u)|^2\le L T_E/P .
\]
The older per-\(c\) absolute maximum for the **same private weights**
\(W_k=\sum_{R:k_R=k}\omega_R\)
is \(\|W\|_\infty\le L R_\omega P/Q_c\). Cauchy bounds the left of (3) by
\(L R_\omega\sqrt{T_E/Q_c}\). Consequently
\[
 Q_c K_s^4\le L D^2 T_E \asymp L T_E^3/V^8. \tag{4}
\]
On the natural near-full scales this still reaches just \(n^6\), not \(n^5\). It excludes stronger supplied values of \(Q_c,K_s\) through the stated inequality.

There is a useful switched exact histogram for seeking a better upper. Let \(b(u)\) count the true ordered noncentral binary pairs at score \(u\), on the same \(p\)-clean alphabet, and
\[
 q_d=\sum_u b(u)b(u+d),\quad
 q_{d,r}=\sum_{u\equiv r\bmod p}b(u)b(u+d),\quad
 \rho(c,k)=\sum_u b(u)b(u+c)b(u+k)b(u+c+k).
\]
These definitions for upper bounds drop private-root conditions; they do not add any mass to the positive source. For any exact \(c,k\), a genuine physical row pair of the rectangle contributes to \(\rho(c,k)\). Interchanging the two actual gap readings transposes the four binary pairs. The switched summation is exact:
\[
          \sum_{p\mid c}\rho(c,k)=\sum_{r\bmod p}q_{k,r}^2
                            \le \min(q_k^2,Lnq_k). \tag{5}
\]
Indeed each residue of binary scores has at most \(n\) ordered pairs on a score-injective roster (choose the first root, then its partner residue), and exact noncentral \(b\)'s are divisor-small. One may remove \(c=0\) on both sides by subtracting \(\sum_u b(u)^2 b(u+k)^2\).

For a genuine retained size dyad \(q_c\asymp Q\) (or actual private vertex roster sizes bounded by \(Q\)), choosing both true columns after the two rows gives
\[
        W_k\le L Q^2\min(q_k^2,nq_k). \tag{6}
\]
The correct next target in (3) is \(\sum_{k\ne0,p\mid k}W_k|\widehat H(k)|\), with these same \(H,W\), rather than an unweighted transfer from a different angular or residue test. Neither (5) nor (6) implies a small \(q_k\) on the winning distribution.

## 3. Low-rank late modulus bounds on the same row recut

The same row-pair's four true binary scores, with starting value \(\alpha\), are
\[
       \alpha,\quad \alpha+c,\quad \alpha+k,\quad \alpha+c+k. \tag{7}
\]
They are a single real four-plus-four equality by the crossing recut, with true score \(2\alpha+c+k\). Thus both congruences \(p\mid c,k\) are on the same true word. This comparison sharpens the general [17-coordinate late hyperplane receiver](https://github.com/Su-long-ai/math/blob/bb50e71b3588f0fb79f3396e6f8da6cec5cf045e/checkpoints/original-two-anchor-adaptive-separable-cubic-readings.md) in this smaller polynomial feature system only.

Fix one actual root in the first pair of (7). Any nontrivial real affine plane in \((\alpha,c,k)\) adds one independent linear score relation. Unless it fixes \(\alpha\), choose the first root's mate (at most \(n\) choices), then one nonconstant other binary score on the resulting line (at most \(n^2\) possible true score labels); all the now-exact other noncentral pairs cost \(L\). If the plane fixes \(\alpha\), the remaining six roots' signed cubic equation has at most \(T_6=\int|F|^6\) completions by absolute Fourier coefficient comparison. A true affine line, without any nondegeneracy qualification, has at most \(Ln^2\) completions: choose an actual score coordinate varying along the line, which determines all four scores on that line. A point has at most \(L\).

With **two** true roots fixed in the same binary pair, \(\alpha\) is fixed and the two-coordinate system \((c,k)\) has real line cap \(Ln^2\) and point cap \(L\). The same limits apply if the anchors are in different binary pairs. The difference of those two binary scores is a linear form in \((c,k)\). If it varies along the line, choose the two mates, which fixes the line parameter and then \(\alpha\). If constant, their scores have a fixed difference, so the two mates cost \(L\) except for equality. On the \(p\)-clean actual alphabet equality would identify the two physical mates and violate row privacy. Even on the original uncleaned alphabet a fixed cubic has only \(O_f(1)\) distinct raw pairs with the same exact score: after fixed integral depression the two distinct roots solve a fixed positive quadratic norm equation. For the point cap choose the two mates by this exact same argument. No chosen normal needs a coefficient-height assumption.

For a bank of \(B\) distinct moduli and a fixed row-word population of total mass \(U\) in weights \([0,1]\), these physical caps give the following averaged upper for late \(J\)-menu capture, with independent normal and target for each modulus and actual anchor. Add to the first term in each row \(LJ^{1-1/m}U/B^{1/m}\).
\[
\begin{array}{c|c|c|c}
\text{features/anchors}&\text{late slice}&m&\text{first term}\\
(\alpha,c,k),\ 1&\text{primitive plane}&4&LJ(n^4+nT_6)\\
(\alpha,c,k),\ 1&\text{prime line}&3&LJ n^3\\
(\alpha,c,k),\ 1&\text{point}&2&LJ n\\
(c,k),\ 2&\text{primitive line}&3&LJ n^4\\
(c,k),\ 2&\text{point}&2&LJ n^2
\end{array}
\]
In a heavy bin greedily select \(m\) physical words with affinely independent feature differences over \(\mathbb Q\), costing the appropriate real cap at each step. For the primitive codimension-one case the square nonzero integer determinant is killed by the adjugate mod the named modulus. For a line at a prime choose a canonical nonzero \(2\times2\) minor. For points a nonzero difference suffices at arbitrary distinct moduli. True integer features have polynomial height, so a given tuple pays at most \(L\) modulus names. Disjointly assign overlapping bins, apply Hölder over bins and moduli, then sum anchor fibres. This raises the divisor-bank power from \(1/18\) to \(1/3\) or \(1/2\) where these actual low-rank features apply. The known \(p\mid c,k\) row words are only at a two-mark scale of order \(T/P^2\); this general late-menu bound does not force a contradiction on that sparse marked reservoir. Distinct-prime or between-word phase statements are not substituted for the true same-word projection.


### Effective relative version after the first native prime

There is a genuine further gain **inside** the earlier fixed-\(p\) rectangle source. Keep only the two-row words already satisfying \(p\mid c,k\) on the same actual \(p\)-score-injective alphabet. Thus all four scores (7) lie in the same residue of this fixed \(p\). That residue contains at most \(n\) ordered true binary pairs: given one true root the other score residue reads its mate.

With two anchors in one true binary pair, \(\alpha\) is fixed in an affine recoding of (7); on any nontrivial real line in \((c,k)\), a varying binary score is selected from at most \(n\) true pairs in \(\alpha\bmod p\). With two anchors in different pairs, if their exact score difference varies on the line, select one anchor's mate and recover the other by this same score residue. The true difference fixes the line parameter and then \(\alpha\). If their difference is constant, the exact binary divisor reads the two mates together (the zero-difference equality of the mates' scores would identify two actual raw roots and is forbidden). Then the one varying binary score again has at most \(n\) rather than \(n^2\) choices. All remaining binary scores are exact, with divisor-small lifts. Hence the real line cap is **\(Ln\) per two actual anchors**; point cap remains \(L\).

For the rank-three feature with only one fixed true root, a plane not fixing \(\alpha\) first chooses that root's mate and then one varying binary score in its actual residue, giving \(Ln^2\). If it fixes \(\alpha\) instead, choose two other binary scores in that residue and predict the third exactly, again \(Ln^2\). A line has at most \(Ln\): if \(\alpha\) varies, choose the anchored mate, otherwise choose a varying binary score in the known residue. The point cap is unchanged. Equivalently, in the table the first terms for fixed \(p\) become respectively \(LJ n^3,LJ n^2,LJ n,LJ n^3,LJ n^2\). The bank is **fresh** and may be sampled after fixed \(p\) and its actual source are chosen. No anti-concentration assertion is made about the already enforced line or point at \(p\).

This gain operates at the actual positive rectangle scale, not merely on an unmarked ambient stock. Select a real \(c\)-size dyad \(q_c\asymp Q\) carrying a subpower fraction of the original marked edge weight. There are only \(O(\log n)\) dyads. Its true weighted rectangles have \(R_\omega\gg TQ^2/(LP^2)\): the density-pruned per-\(c\) count is \(\gg q_c^4/(LP)\), and the dyad's dense actual edge population has size \(\gg T/(LP)\). For each *same* true ordered row pair collect \(\sum\omega_R\) over its actual column pairs; this is at most \(LQ^2\). Divide by a common \(LQ^2\) to get a fixed weight in \([0,1]\), with total \(U\gg T/(LP^2)\). The physical row pair, not a reselected independent octet, owns the weight.

For arbitrary \(B\) distinct fresh moduli, allow \(J\) ad hoc primitive lines in \((c,k)\) per modulus and two true early anchors. The all-modulus argument now gives the following relative upper for the **original rectangle weight** lost to the labelled union:
\[
  \frac{\operatorname{average\ lost\ rectangle\ weight}}{R_\omega}
       \ll L\left(\frac{Jn^3 P^2}{T}+\frac{J^{2/3}}{B^{1/3}}\right).\tag{8}
\]
For \(0<\sigma<\delta/2\) and \(J=n^{o(1)}\), a polynomially large fresh bank gives a fixed-power saving. With prime lines in the one-anchor rank-three features the relative first term improves further to \(LJn^2P^2/T\), at the same bank power. The positive projection in (8) also permits deleting these late menus from the signed Gram (3) if its right-hand side divided by \(R_\omega D\) dominates the bound in (8). In particular the near-full amplitude case has this spare margin for most fresh moduli. No assumption about equality of separate prime outcomes or angular gauges is used.


### The final physical row after the other twelve roots have been read

An even later one-dimensional forecast is available *on these very rectangles*. Fix \(p,c\), the first true row and the two true columns. This is a prefix of twelve actual roots, not only a projected score prefix. The remaining row is in the first row's exact \(p\)-score residue class. Its exact \(k\) determines the two actual binary scores and leaves \(L\) possible four-root rows. Alternatively any one specified true raw coordinate of this remaining row, at its exact integer value, reads its physical mate by the actual \(p\)-score injectivity, and then reads the other pair's score from the **same exact \(c\)**. This again leaves only \(L\) possible rows. This point argument works on the original physical active mask and for its original \(\omega_R\).

For each fresh modulus independently, allow a forecast of up to \(J\) residues of either such nominated coordinate after all twelve true roots have been seen. The forecast may be different at every true prefix and modulus. At a fixed \(c\) there are at most \(q_c^3\) possible prefixes, while the full dense private \(R_{\omega,c}\gg q_c^4/(Lp)\). The one-dimensional nonzero-difference determinant argument, with the \(L\) exact point cap, therefore gives average original rectangle loss fraction
\[
       \ll L\left(\frac{JP}{Q_c}+\sqrt{\frac{J}{B}}\right).
       \tag{9}
\]
For the lag it is equivalent to work with \(k/p\) over fresh primes coprime to \(p\), or to use the actual \(k\) over arbitrary distinct moduli. These different readings are not automatically independent constraints. This test is relative already for any \(\sigma<\delta\) at the natural \(Q_c\). Inequality (9) also stays valid for a finite union over the four raw slot choices.

At the cost of a small actual source deletion, the fresh forecast can instead be an adaptively chosen affine line or conic modulo the fresh \(q\), in the two raw coordinates of one real binary pair of the unread row. After integral depression write \(f(x)=x^3+\kappa x\) and \(p>3\) away from the fixed normalization primes. Delete from each real \(c\) the row cells \(r=\alpha\bmod p\) for which \(r=0\) or \(27r^2+16\kappa^3=0\). These are at most three actual cell names per \(c\). Each such row cell has at most \(Ln\) gap vertices by \(p\)-score injectivity and the off-center binary exact-fibre cap; the original edge loss is at most \(Ln\sum_{p\mid c}q_c\le Ln^5/P=o(T/P)\). Reapply the usual source pruning. If a real size dyad was desired choose it after this deletion. No claim is made about preserving a previously selected rare row cell.

The affine cubic of a remaining complete physical binary pair modulo \(p\) is
\(X^3+Y^3+\kappa(X+Y)=r\).
Its projective closure is smooth: the leading \(X^3+Y^3\) has no singular point at infinity in these characteristics; in the affine part \(X^2=Y^2=-\kappa/3\) at a possible singularity, forcing \(Y=-X\) and \(r=0\), or \(Y=X\) and \(27r^2+16\kappa^3=0\). Thus it is geometrically irreducible. Any real line or conic containing a subset of actual integral raw pairs rationalizes: the corresponding real linear dependence among degree-at-most-two monomial evaluations of those exact integer pairs gives a nonzero rational dependence; clear denominators and content to obtain a primitive integer equation with the same incidences. Its reduction at \(p\) is nonzero of degree at most two, hence by Bézout meets that smooth cubic in at most \(3\) or \(6\) distinct projective points respectively. Injectivity of the physical raw residues follows from score-residue injectivity. Once these two raw coordinates are read, the other actual binary pair follows up to \(L\) possibilities from \(c\). This proves exact real line/conic caps \(L\) per same twelve-root prefix. The \(p\)-smoothness gate is imposed only on the actually used first native row residue, not on a fresh \(q\).

For a bank of \(B\) arbitrary distinct fresh moduli, allow a menu of up to \(J\) primitive affine lines (or primitive conics, degree at most two) per true prefix and modulus. Use the raw pair feature \((X,Y)\) or \((X,Y,X^2,XY,Y^2)\) in the same divisor-determinant argument, now at dimension \(2\) or \(5\). The average loss fraction from the original positive weighted private rectangles is
\[
       \ll L\left(\frac{JP}{Q_c}+\frac{J^{1-1/m}}{B^{1/m}}\right),
                  \qquad m=3\text{ or }6. \tag{10}
\]
Primitivity is in the effective displayed features. For fixed \(p\) and a bank of polynomial cardinality this is true relative escape, even after all other rectangle roots have been read. It is not a statement that an independent fresh modulus automatically presents a short list of these raw curves. For the signed Gram after deletion, the right side of (9) or (10) has to be power-smaller than \((g/D)^2\) (or a verified stronger matching loss estimate must replace the trivial \(D\) cap).

## 4. Why the generic two-score divisor upper alone cannot improve the histogram

This is an abstract score obstruction, not an example of a fixed cubic input. There are strict integer Sidon sets \(S\) of \(n\) elements in an interval of length \(O(n^2)\): for an odd prime \(n\), take \(2ni+(i^2\bmod n)\), \(0\le i<n\). Equality of pair sums fixes the high digit and hence both the sum and product of the two indices mod \(n\). For typical \(p\asymp n^{1+\sigma}\), \(0<\sigma<1\), divisor counting allows deletion of \(o(n)\) actual colliding labels so the remaining set is \(p\)-injective. Its distinct unordered nonrepeat pair sums \(B_2\) still number \(\gg n^2\). Inside each residue, \(B_2\) lies in one interval of quotient length \(O(n^2/p)\). Cauchy at the additive-energy scale gives
\[
 \sum_{p\mid c,k}\rho_{B_2}(c,k)
       =\sum_{r\bmod p} E(B_2\cap(r+p\mathbb Z))
       \gg n^6/p^2 .
\]
Of the \(O(n^4/p^2)\) possible \((c,k)\), the degenerate lines
\(c=0,k=0,c=\pm k\) cost only \(O(n^4/p)\) total. Thus some nondegenerate \((c,k)\) with both native congruences has \(\rho_{B_2}(c,k)\gg n^2\). At such a fixed \((c,k)\), sharing a physical summand between two of the four binary pairs costs only \(O(n)\): their **different** scores force their remaining summands to have a fixed nonzero difference, which has at most one ordered representation, and then there are at most \(n\) possible shared summands. This example even permits private extra columns: at fixed gap \(c\), fixing one appointed physical summand costs \(O(n)\) gap vertices by the strict pair-sum cap, versus \(\gg n^2\) available. So a power improvement to the complete all-private \(q_c^3\) fixed-\(k\) count cannot follow just from strict binary divisors and native injectivity. A true cubic local-derivative, small-cover or Fourier input is needed. The example does not satisfy the project's real cubic alphabet condition.

For literature comparison, [Wooley's Sums of Two Cubes, Theorem 2](https://www.math.purdue.edu/~twooley/publ/1995%20T3P.pdf#page=1) bounds proper duplicate representations at exact shift zero on a full interval. It does not bound (7) at arbitrary \(c,k\); even its \(M^{5/3+\epsilon}\) height scale is \(n^{10/3+o(1)}\) at critical height. [Brüdern--Vaughan, A Montgomery--Hooley Theorem for sums of two cubes, Theorems 1.1--1.4](https://doi.org/10.1007/s40879-021-00495-4) control full initial-interval variance in progressions; the proof's complete cubic Weyl sums do not give the same-shift four-way sparse intersection (7) or the signed angular budget (3).

The [finite true cubic regression](../experiments/support-rectangle-active-score-angular-phase.js) checks the actual complex two-column Gram, the independent direct integral of its exactly matched four-score gauge, the switched histogram, and the genuinely conditioned fresh-modulus finite determinant check. It does not claim the small finite fixture has an asymptotic proper margin or that the unrestricted target follows.
