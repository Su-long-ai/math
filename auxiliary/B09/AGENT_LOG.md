# B09 agent log

## 2026-12-02 — checkpoint 1

- Read the current main conic support note and the A09 external-theorem inventory before starting.
- Audited Mohammadi–Pham–Warren, arXiv:2111.04072, Theorems 1.1–1.5, against the actual family \(C_{W,\alpha}\), \(A_p\times A_p\), \(p\asymp n^2\).
- Audited Rudnev–Wheeler, James Wheeler, arXiv:2104.10534, Theorems 1.1, 1.3 and 3.2. The fixed-\(\alpha\) family has the rotated-grid issue and only \(n\) anchors; varying \(\alpha\) destroys the common asymptotic directions.
- Recorded the exact conic determinant and the exponent ledger in checkpoint-1.md.
- Tested the hybrid diagonalization and two-anchor line pairing. The third-root incidence \(X=Y+\alpha(Z-W)\in A\) must remain present; dropping it is not an admissible lift.
- Constructed a sharp uncolored modular obstruction: for every nonconstant cubic, a sparse set of \(n\) physical roots at \(M\asymp p\asymp n^2\) can support \(\gg n^3\) four-distinct, nonzero exact-\(t\) records on nonsingular conics. The construction does not impose the first-prime label or a single fixed exact-\(t\) row; it therefore refutes only a universal uncolored modular saving, not the full main-branch claim.
- Added test_conic_regression.py. Independent local checks passed for the determinant identity, two-anchor codegrees (p=7,11,13; K=0,1), singular-conic incidence counts (same test grid), and the p=101 sparse-root example (598 additive energy, 336 four-distinct records, all 336 nonzero exact-\(t\) and nonsingular).

## Decision

Do not continue searching for a stronger *unweighted* point-conic or generic Möbius-hyperbola bound at this scale. The generic incidence target is already sharp at \(n^3\).

## Successor

Search specifically for a colored/weighted conic incidence theorem or a new lifting that simultaneously retains:
1. the exact quotient \(t/p\);
2. the first-prime row label;
3. the physical third-root incidence \(X=Y+\alpha(Z-W)\in A\).

A proposed result must be checked against the construction in checkpoint-1.md. Do not repeat generic Vinh/spectral or weighted cross-code searches already audited by A09.


## 2026-12-02 — checkpoint 2

- Recovered the live main frontier before continuing: the scalar eighth remains OPEN; the active main interfaces are the fixed-\(T\), \(p\)-unit primitive-matrix incidence and the signed cofactor-chirp/cycle-trace estimate. A08's fixed-\(\lambda=\Omega/g\) affine family is a sharp linear matching, not a superlinear cycle family.
- Made the conic dictionary exact: with \(q(u,v)=a(u^2+uv+v^2)+b(u+v)+c\), \(P(u)-P(v)=(u-v)q(u,v)\); the physical conic incidence is the same modular equal-difference count, i.e. the additive energy of the multiset \(P(A_p)\). This explains why the uncolored \(n^3\) exponent is sharp and why an F_p-only theorem cannot close the first-prime branch.
- Added the p-adic carry expansion for \(x=r+pk\), and connected it to the main exact identity \(t/p=uq(x,y)-j'v\). The residue conic forgets the lift digits; the first-prime mark is an integer roughness condition.
- Audited Yuhan Chu, arXiv:2510.20104, Theorems 1.1–1.3. The separated-line results do not improve the parallel-line support bound; the non-separated weighted theorem loses at the natural \(k=3\), mass-\(p\) scale, and the two-anchor subtraction only sees common-point pairs, not one-record incidences. The physical anchor-pair weights can be as large as \(n\).
- Audited Mansfield–Mudgal, arXiv:2310.02950, Theorem 1.3. Its \(J_s(A)\) bound is in the correct \(|A|\le p^{1/2}\) range, but the fixed-slope conic system has a twisted quadratic scaling (homogeneous factor \(\alpha^3\), plus the depressed-cubic constant \(K\)); diagonalization also mixes the Cartesian grid. No direct application.
- Extended the deterministic regression to verify the exact carry identity and the first p-adic digit formula on all 336 four-distinct records in the \(p=101\) example. Independent local checks also pass for the conic determinant, two-anchor codegrees, and singular-conic counts.
- Wrote checkpoint-2.md and updated test_conic_regression.py.

## Current decision

No external unweighted conic, generic Möbius-hyperbola, quadratic-VMVT, or generic p-adic point-line theorem presently attaches to the full colored one-record problem. Do not repeat those searches without a new hypothesis or a new exact lifting.

## Next successor

Continue on the lifted/colored conic itself: retain the exact integer quotient \(t/p\), its first-prime row label, and the physical third root simultaneously. Any candidate must survive both the \(\gg n^3\) uncolored obstruction and A08's \(\gg n\) fixed-\(\lambda\) matching.


## 2026-12-02 — checkpoint 3: paired cofactor phase bridge

- Added the switched pairing of the same four roots. The original record has row \(g=P(x)-P(y)=P(z)-P(w)\); the switched pairing has cross-transition row \(\rho=P(z)-P(x)=P(w)-P(y)\). These are different row systems and are not conflated.
- Proved the exact identity
  \[
  \Omega+\Omega^\times
  =a_3(x-w)(y-z)(x+w-y-z),
  \]
  where \(\Omega\) is the original cofactor determinant and \(\Omega^\times\) is the switched one. The corresponding phases satisfy \(\lambda=\Omega/g=\alpha-\alpha^{-1}\) and \(\mu=\Omega^\times/\rho=\beta-\beta^{-1}\).
- Proved that, on the generic four-distinct cell, a fixed joint code \((g,\rho,\lambda,\mu)\) has at most 24 residue quadruples: each phase has at most two slope preimages; the phase-sum identity fixes \((j')^3\) up to three roots; then \(P(y+j)-P(y)=g\) has at most two roots. For \(M\le Cp\), the physical fibre is at most \(24(C+1)^4\).
- Connected the identity to A02's exact fixed-T pair matrix. With \(s=x+w,r=y+z,A=x^2-xw+w^2+\kappa,B=y^2-yz+z^2+\kappa\), one has \(t=sA-rB\) and
  \[
  9(\lambda g+\mu\rho)^2
  =(s-r)^2(4(A-\kappa)-s^2)(4(B-\kappa)-r^2).
  \]
  This is a new phase constraint on the same physical primitive-matrix data; no determinant-counting saving is claimed yet.
- Extended auxiliary/B09/test_conic_regression.py. The \(p=101\) sparse-root example has 336 records and 336 distinct joint phase codes (maximum fibre 1); all 336 pass both paired identities.
- Added an A08 joint-phase negative control at \(p=10007\): a greedy selection gives 88 root-disjoint records with fixed \(\lambda=3436,\mu=2245\), distinct original rows \(g\), distinct cross rows \(\rho\), and distinct integer \(\Omega,\Omega^\times\), all on the same exact \(t=p^3C_0\). This rules out any sublinear fixed-\((\lambda,\mu)\) fibre claim. It is a matching, not a cycle-rich family.
- Audited Mohammadi–Stevens Theorem 1 and Kerr–Mohammadi–Shparlinski Theorems 1.1–1.3. The first is close in the \(n\le p^{5/8}\) range but controls equality energy of a quadratic pair norm, not the cubic difference/determinant \(sA-rB=t\). The second requires one polynomial image of a consecutive interval, not arbitrary sparse roots or the four-role mixed conic.
- Durable note: auxiliary/B09/paired-cofactor-phase-bridge.md. Regression code commit: d345337f3cd1b9c657124d73e79ed3a52c7d6c30.

## Current decision

The four-coordinate phase code has bounded fibres, but the phase pair alone can be linear even with distinct rows and integer cofactor determinants. Do not search for a sublinear fixed-phase theorem. The new identity should instead be fed into A02's fixed-T primitive matrix and A01's signed cross-code aggregation.

## Next successor

Determine whether A02's exact transition code \((\beta,b,\Delta_\square R,W_\square)\), together with the fixed outer pair and the common \((p,t,T)\) cell, already determines the square of the paired phase sum in (3) up to bounded multiplicity. If not, isolate the minimal additional pair-difference coordinate needed, then test whether the resulting code can be retained before A01's signed character sum takes absolute values.


## 2026-12-02 — checkpoint 4: A02 phase transfer and Jacobi kernel

- Refined the A02 connection. Its fixed-outer transition code \((\beta,b,\Delta_\square R,W_\square)\) leaves at most two base-sum values \(h=S_0-S_1\); for each \(h\), it fixes the inner pair sum and square sum. Therefore the square of the paired phase sum \((\Omega+\Omega^\times)^2\) takes at most two values on one fixed-outer code fibre, and \(\lambda g+\mu\rho\) takes at most four values over \(\mathbb F_p\).
- Rewrote the paired phase sum in A02's square-sum coordinates:
  \[
  (\Omega+\Omega^\times)^2
  =(S_0-S_1)^2(2Q_0-S_0^2)(2Q_1-S_1^2).
  \]
  The B09 regression now checks this identity as well as the pair-norm form.
- Derived the complete-line Jacobi identity, for nontrivial multiplicative \(\chi\) and \(g,\rho,S\ne0\):
  \[
  \sum_{g\lambda+\rho\mu=S}\chi(\lambda)\overline{\chi(\mu)}
  =-\chi(-1)\chi(\rho)\overline{\chi(g)}.
  \]
  The zero line \(S=0\) is resonant with magnitude \(p-1\); the generic physical cell has \(S=\Omega+\Omega^\times=a_3(x-w)(y-z)h\ne0\).
- More generally, the line kernel \(1_{g\lambda+\rho\mu=S}\chi(\lambda)\overline{\chi(\mu)}\) is a monomial unitary matrix because \(\lambda\mapsto(S-g\lambda)/\rho\) is an affine permutation. Thus it has exact \(\ell^2\) operator norm one. This is a candidate paired Bessel estimate.
- Isolated the actual missing hypothesis: physical coefficients are rank one in endpoint variables \(c_xc_w\overline{c_yc_z}\), but \(\lambda,\mu\) are joint gap-ratio coordinates. A rank-one factorization after pushing the physical weights to the \((\lambda,\mu)\) line is not yet proved. Do not invoke the unitary bound for a general two-variable weight.
- Added a Legendre-character regression for the nonzero and zero Jacobi lines; it passes at \(p=101\).
- Updated durable note auxiliary/B09/paired-cofactor-phase-bridge.md; latest test script commit: e50baa487ca276a49d206666e47d733335baae0e.

## Updated next successor

Test whether the physical rank-one endpoint coefficient, after fixing the original and cross row labels and the A02 transition code, admits a bounded-rank decomposition in the two phase variables \((\lambda,\mu)\). If yes, the monomial-unitary line kernel gives an exact paired Bessel bound with the original row normalization. If not, isolate the precise nonseparable factor and derive a weaker bound that still retains the zero-sum lift and the \(S\ne0\) line condition. A08's fixed-\((\lambda,\mu)\) root-disjoint matching remains the mandatory counterexample to any unconditional phase-dispersion claim.


## 2026-12-02 — checkpoint 5: no-loss paired Bessel bound

- Identified the exact zero-sum lift in the switched pairing: \(t^\times=P(z)-P(x)-P(w)+P(y)=-t\). Hence the two quotient lifts \(t/p\) and \(t^\times/p\) sum to zero. The two row labels are \(g,\rho\), not generally opposite; this supplies the zero-sum-lift component but not A04's entire opposite-residue hypothesis.
- Upgraded the monomial-unitary kernel to a physical weighted estimate. For fixed \((g,\rho,S)\), \(\mu=(S-g\lambda)/\rho\) is a permutation of \(\lambda\). The joint-code bound gives at most 24 records per \(\lambda\); partitioning into at most 24 graph classes makes both phase coordinates injective on each class.
- On each class the original physical coefficient factors exactly as \(c_xc_w\overline{c_yc_z}=a(\lambda)\overline{b(\mu)}\). The unitary line kernel and Cauchy–Schwarz across classes yield
  \[
  \left|\sum_{\mathcal R_{g,\rho,S}}c_xc_w\overline{c_yc_z}
  \chi(\lambda)\overline{\chi(\mu)}\right|
  \le
  \left(\sum_{\mathcal R}|c_x|^2|c_w|^2\right)^{1/2}
  \left(\sum_{\mathcal R}|c_y|^2|c_z|^2\right)^{1/2}.
  \]
  There is no factor 24, and any fixed \(1/(N_gN_h)\) normalization factors out unchanged. This is a genuine no-loss paired Bessel estimate for the physical rank-one coefficient.
- The regression now tests the Bessel bound on the 336-record \(p=101\) sparse-root example (328 line groups, at most two records per line) and on a full-field \(p=11\) stress test with repeated joint-code fibres (480 records, maximum joint fibre 2, maximum line size 4). Both pass; the maximum observed Bessel ratio is 1.
- Updated the paired-phase note and the regression. Latest regression commit: cb3d110f29b413c06df70bf8cc050e50c72e24cc.

## Remaining global gap

The local paired Bessel estimate is now proved, but its right-hand side contains endpoint-pair energies. It does not yet show that summing over all \((g,\rho,S)\) slices, with the original reciprocal row normalizations, reaches the required global \(n^{-1+o(1)}\) covariance. The next task is to sum these endpoint energies without replacing \(N_g,N_h\) by crossed-row sizes, and to compare the resulting expression with A04's quotient-LCM-disperse rich fan and A01's medium/small-row cross-carry endpoint.


## 2026-12-02 — checkpoint 6: exact A01 row orientation

- Aligned the four-root conic record with A01's chord rows. The original chords \((x,y),(z,w)\) lie in row \(g\) and have exact carry \(t\). The cross chords \((x,z),(y,w)\) lie in row \(h=-\rho\) and also have exact carry \(t\). Reversing both cross chords gives row \(\rho\) and carry \(-t\).
- This confirms the B09 paired identity is a concrete four-root subconfiguration of the A01 cross-row carry geometry, and its reversed form has the zero-sum quotient lift. It is not the full general eight-root A04 covariance switch; that distinction is recorded explicitly.
- The physical rank-one endpoint coefficient in the Bessel estimate is the same root product appearing in the original transition coefficient \(w_xw_w\overline{w_yw_z}\). The local bound is valid on each fixed \((g,h,S)\) slice; the global summation over \(t\), rows, and the A04 rich fan remains open.

## Next

Use the A01 definitions \(C_g(K)\), \(N_g\), and the A04 coefficient \(z_c(\alpha)\) to compare the B09 slice Bessel bound term-by-term with the actual off-diagonal covariance atom. Determine exactly which part of the general eight-root covariance is covered by this four-root special configuration, and whether the A02 fixed-outer code can supply the missing multiplicity control for the remaining part. Do not replace \(1/(N_gN_h)\) by crossed-row normalizations.


## 2026-12-02 — checkpoint 7: nonzero-level conics and A04 tensor Bessel form

- Extended the paired-phase formulas from the equal-row case \(\delta=0\) to the genuine nonzero conic level
  \[
  P(x)-P(y)-P(z)+P(w)\equiv\delta\pmod p.
  \]
  With \(g=P(x)-P(y)\), \(g-\delta=P(z)-P(w)\), \(\rho=P(z)-P(x)\), and \(\rho+\delta=P(w)-P(y)\), the two phase ratios satisfy
  \[
  \lambda=\alpha(1-\delta/g)-\alpha^{-1},\qquad
  \mu=\beta(1+\delta/\rho)-\beta^{-1}.
  \]
  Each is still quadratic in its gap slope, so the joint code \((g,\rho,\delta,\lambda,\mu)\) has the same at-most-24 residue fibre on the generic cell.
- The switched defect is exactly \(-t\). Thus the two paired conics have opposite centered residues \(\delta,-\delta\) and quotient lifts \(K,-K\), precisely the local opposite-residue zero-sum-lift pattern needed by A04.
- Generalized the no-loss Bessel estimate to fixed \((g,\rho,\delta,S)\) slices. The p=11 full-field regression checks 3,944 generic nonzero-level records; maximum joint-code fibre 4, maximum line size 8, and maximum Bessel ratio 1. The p=101 sparse-root \(\delta=0\) regression remains green.
- Added a tensor-product Bessel lemma for an A04 pair of four-root transitions \(R_+,R_-\) with defects \(\delta+pK\) and \(-\delta-pK\). Each transition has its own affine phase-line permutation; the lift map \(K\mapsto-K\) is also a permutation. The pair code has bounded fibre \(L^2\), and the rank-one coefficient product \(\zeta_+\zeta_-=A(R_+)\overline{B(R_-)}\) is controlled with no \(L^2\) loss after graph decomposition and Cauchy–Schwarz. The original \(1/(N_gN_h)\) normalization stays attached to the original rows.
- A02's fixed-outer code controls \(S_\pm^2\) up to two values each, hence each \(S_\pm\) has at most four values per code. The required phase-sum stratification is therefore constant-size where that code applies.
- Durable note: auxiliary/B09/paired-cofactor-phase-bridge.md. Latest nonzero-level regression commit: 488279f1e0375a3d272d28a36a07fb79a40f7d22.

## Remaining global problem

The local A04-shaped paired Bessel estimate is now available. The unresolved step is summing its endpoint transition energies over the quotient-LCM dispersed rich fan and over all original \((g,h,K)\) rows, while keeping \(1/(N_gN_h)\). This must be compared directly with A01's medium/small-row cross-carry endpoint; do not replace the original row populations by the crossed residue populations.


## 2026-12-02 continuation 8 — exact zero-sum pair-score anti-diagonal

**PROVED local endpoint compression; global fan transfer remains OPEN.**

The exact A04 opposite-residue lift has \(t_++t_-=0\). Under the A02 rectangle dictionary this is
\[
T(V_0)+T(V_1)=T(U_0)+T(U_1).
\]
A positive cubic two-sum fibre lemma is now proved for every fixed integral cubic on the retained positive tail: the nonexceptional level is divisor-sized via
\[
3a(x+y)+2b\mid
4b^3-18abc+54a^2d-27a^2m,
\]
and the unique exceptional depressed level is a fixed positive-definite norm equation. Therefore the full opposite-score anti-diagonal has only \(n^{2+o(1)}\) physical inner pair-pairs for each fixed outer pair. Fixing A02's \(\beta=T(V_1)-T(V_0)\) makes each code fibre \(M^{o(1)}\).

The two Bessel endpoint energies on this slice are consequently \(n^{2+o(1)}\), preserving the original \(1/(N_gN_h)\) factor. On a fixed A01 common-neighbor fan, summing the complementary inner endpoint first produces an arbitrary complex shared-root vector \(b_V\) with \(\|b\|_2^2\le n^{2+o(1)}\). A01's one-anchor prime-color large sieve then gives the desired \(n^{3+o(1)}\) class-square scale.

Durable:
- \`auxiliary/B09/checkpoint-8-zero-sum-pair-score-antidiagonal.md\`
- \`auxiliary/B09/experiments/b09_zero_sum_pair_score_fibre.py\`

The remaining bridge is global: the original row-normalized covariance must be transferred into these A01 shared-root class-sums, keeping \(1/(N_gN_h)\) and not identifying B09's conic modulus with A01's three auxiliary prime colors. The new local estimate does not claim the scalar eighth is closed.


## 2026-12-02 continuation 9 — Veronese lift and recent incidence-theorem audit

**PROVED exact lift; external theorem applications quantitatively rejected.**

- Rewrote the anchored conic exactly as a hyperplane graph on the five-coordinate Veronese lift
  \[
  (Z,Y)\mapsto(Z^2,Y^2,Z,Y,ZY)\in\mathbb F_p^5.
  \]
  For \(\alpha\ne0\), the graph coefficients are
  \[
  \left(
  \frac{\alpha^3-1}{3\alpha^2},
  \alpha^{-1},
  -\frac{(2\alpha^3+1)W}{3\alpha^2},
  -W,
  \frac{(\alpha^3-1)W^2+(\alpha-1)\kappa}{3\alpha^2}
  \right).
  \]
  The coefficient map is injective because its second and fourth coordinates recover \(\alpha\) and \(W\).
- Audited Kong–Tamo, arXiv:2408.10977, Theorem 1.2. The family is a valid exact instance with graph dimension \(n=4,d=1\), but its error is \(p^2\sqrt{|\mathcal P||\mathcal V|}\asymp p^{13/4}=n^{13/2}\), far above the direct \(O(n^3)\) degree bound. It also does not retain exact carry or least-prime weights.
- Audited Arala–Chow (2026), DOI 10.1017/prm.2026.10130, Theorem 1.3. Its \(|\mathcal P|,|\mathcal Q|\gg p^2\) density requirement fails at \((p,p^{3/2})\); the dual coefficient curves are generically quadratic in the physical anchor coordinate, not a fixed polynomial graph.
- Added exact regression `check_veronese_conic_lift`: 500 distinct coefficient vectors and 12,500 Veronese identity checks for \(p=101\). An independent arithmetic execution passed (155 incidences in the fixture). The branch test itself is added but has not yet been run by owner-branch CI.

Durable:
- `auxiliary/B09/checkpoint-9-veronese-hyperplane-theorem-audit.md`
- `auxiliary/B09/test_conic_regression.py`

Commits:
- `cf3df89224fa2614572beb0dc922fc717b25df7f` — exact Veronese regression
- `3aad2ae30f3c5c10d157a2a8621c53fd27f23d6e` — theorem audit checkpoint

## Next

The new exact normal form is a weighted hyperplane incidence between the sparse Veronese set and the two-dimensional coefficient surface (5) in checkpoint 9. Continue by testing whether the A02 exact quotient and A01 least-prime row labels can be attached as a nontrivial weight on this surface. Any candidate must beat the sharp \(\gg n^3\) uncolored obstruction while retaining the original \(1/(N_gN_h)\) normalization. Do not restart generic conic, Cartesian-grid, or polynomial-graph estimates.


## 2026-12-02 continuation 10A — asymmetric anti-diagonal one-anchor estimate

**PROVED asymmetric local estimate for the A01 one-anchor prime-color operator. Prime identification with the B09 conic modulus is proved only on the zero-residue (delta=0) slice; transport on delta!=0 remains OPEN.**

- Refined checkpoint 8's common-fan vector: for a fixed A02 outer pair U0,U1, it is enough to take V in the one-anchor neighborhood of U0 and its score-complementary V' in the one-anchor neighborhood of U1. No common-neighbor condition on both inner endpoints is needed.
- The exact anti-diagonal gives T(U0)-T(V)=-(T(U1)-T(V')). On the delta=0 slice, p divides these diagonal defects and a sign-invariant A01 selector gives the same first-prime color on both edges. On the genuinely nonzero-level B09 conic, t_+=delta+pK and t_-=-delta-pK with delta!=0, so p is a row modulus, not a prime divisor; it must not be identified with an A01 edge color. Transport of the original A01 marks through the A04 switch remains open.
- The positive cubic two-sum fibre bound gives at most M^{o(1)} complementary V' for each V. Hence the asymmetric vector has ell^2-mass at most n^{2+o(1)}; the one-anchor class size n^{1+o(1)} yields the n^{3+o(1)} endpoint for the actual A01 prime-color sum, with the original 1/(N_g N_h) factors inside the arbitrary complex coefficient. This bounds the nonzero-level B09 sum only after the missing prime-transport map is supplied.
- Direct-summing over outer pairs gives an explicit factor n^{3+o(1)} sum_{U0,U1}|a_{U0,U1}|^2. For the B09 rank-one outer coefficient this norm is exactly (sum_x |w_x|^2)^4; it must be matched to the main Fourier normalization rather than assumed to be one.
- Added an exact arithmetic regression over four integral cubics and 31,540 anti-diagonal atoms. It verifies both diagonal and crossed opposite-score identities and sign-invariant prime-factor synchronization; it does not assert that the nonzero-level conic modulus is an A01 first prime.

Durable:
- auxiliary/B09/checkpoint-10-asymmetric-antidiagonal-prime-synchronization.md
- auxiliary/B09/experiments/b09_asymmetric_antidiagonal_prime_sync.py

Regression: PASS (31,540 anti-diagonal atoms).

## Next

Derive the A04-to-A01 prime-transport map on the delta!=0 switched conic, then audit the global outer-pair normalization and combine the direct-sum bound with the exact original row weights. Do not claim scalar-eighth closure.


## 2026-12-02 continuation 10 — primitive exact-carry determinant

**PROVED exact gcd-preserving lift; fixed-determinant theorem family audited and rejected as a standalone closure.**

- From \(P(x)-P(y)=(x-y)q(x,y)\), define
  \[
  j=x-y,\quad j'=z-w,\quad q_1=q(x,y),\quad q_2=q(z,w).
  \]
  For \(p\mid t=j q_1-j'q_2\), \(p\nmid j' q_1\), and \(\alpha_0\equiv j(j')^{-1}\pmod p\), the exact carries
  \[
  u=(j-\alpha_0j')/p,\qquad v=(q_2-\alpha_0q_1)/p
  \]
  satisfy
  \[
  t/p=u q_1-j'v.
  \]
- Proved exact gcd preservation:
  \[
  \gcd(u,j')=\gcd(j,j'),\qquad
  \gcd(v,q_1)=\gcd(q_2,q_1).
  \]
  Hence primitive physical gap/cofactor pairs lift to a doubly primitive integer determinant matrix.
- Audited Chapman–Mudgal, arXiv:2509.20259, Theorems 1.1–1.2. Their full-box fixed-determinant count forgets the anisotropic row scales and the sparse pair image; the (p)-rough determinant main term remains order (N^2), and Theorem 1.2 shows the error is of the natural order when \(h\ge N^{1+\delta}\).
- Audited Ganguly–Guria, arXiv:2410.04637v3, Theorems 1.2, 1.4, 1.6. The available weights (one arbitrary entry, two periodic entries for determinant 1, or four smooth profiles) do not cover the nonseparable physical pair-image indicator and original \(1/(N_gN_h)\) row weights.
- Added exact regression: 168 records at \(p=11,\kappa=2,A=\{1,\ldots,8\}\), checking determinant identity and both gcd equalities. Commit `8a1053c807bfe7c9aa2705be4107d3ca462ca7e8`.

Durable:
- `auxiliary/B09/checkpoint-10-primitive-carry-determinant.md`
- `auxiliary/B09/test_conic_regression.py`

Commit:
- `fe67793b9d0e1bc00afc45271407b4783f8a8efb` — checkpoint 10
- `8a1053c807bfe7c9aa2705be4107d3ca462ca7e8` — regression

## Next

Continue from the sparse pair image \(\mathcal S_A=\{(x-y,q(x,y)):x,y\in A\}\), not the full determinant box. Seek a weighted incidence estimate for two copies of \(\mathcal S_A\) coupled by \(u q_1-j'v=t/p\), retaining the least-prime condition and \(1/(N_gN_h)\). The exact gcd preservation is the arithmetic input to exploit; generic determinant counts are now a documented dead end.



## 2026-12-02 continuation 10B — B03 global lift-pair specialization

- Identified B09's exact carry digits with B03's full label at the primitive direction (k,m)=(1,alpha0): U=u and V=v, with the same exact determinant T=uh-j'v.
- The support-integration theorem now gives M^{o(1)} physical completions across all anchors for fixed (p,t,alpha0,u,v), outside the paid u=0, zero-norm component of total size nM^{o(1)}. This is a genuine sparse-pair-image fibre bound, not a generic determinant-box count.
- Scope is the original p|t first-prime record. It does not directly cover the nonzero-level crossed B09 conic where delta!=0 and p is only a row modulus. The exact A04 switch on the two full labels remains open.

Durable: auxiliary/B09/checkpoint-10-primitive-carry-determinant.md (section 6).


## 2026-12-02 continuation 11 — A04/A01 prime transport through the alternate matching

**PROVED exact generic-atom transport; final Bessel-slice/global normalization audit remains.**

The apparent `delta!=0` obstruction came from using only B09's crossed pair-sum matching. For the same A04 covariance atom
`c=(x,y), c'=(x',y'), d=(u,v), d'=(u',v')`
with
`P(x)-P(y)-P(x')+P(y') = P(u)-P(v)-P(u')+P(v') = pK`,
use the alternate A01 matching
`U0=(x,y'), V0=(y,x'), U1=(u',v), V1=(v',u)`.
Then
`T(U0)-T(V0)=pK`,
`T(U1)-T(V1)=-pK`,
and
`T(U0)+T(U1)=T(V0)+T(V1)`
as exact integer identities. Thus the original B09 modulus p is a genuine A01 prime color on both alternate-pairing edges, even though it divides neither crossed B09 level when delta is nonzero.

The covariance coefficient is exactly
`B(U0)B(U1) conjugate(B(V0)B(V1))`.
All B09 phase multipliers and the original `1/(N_g N_h)` can be kept inside an arbitrary p-dependent inner coefficient. The positive cubic two-sum fibre bound, O(1) prime overlap, and one-anchor class size n^(1+o(1)) give the vector-valued estimate
`sum_p |sum_{V:p|T(U0)-T(V)} b_{p,V}|^2 <= n^(3+o(1))`
for p-dependent coefficients, hence the direct-sum outer bound at the exact n^3 scale. The outer rank-one coefficient norm is exactly `(sum_x |w_x|^2)^4`.

Durable:
- `auxiliary/B09/checkpoint-11-two-pairing-prime-transport.md`
- `auxiliary/B09/experiments/b09_two_pairing_prime_transport.py`

Mainline regression mirror:
- `experiments/integrator_b09_a04_a01_two_pairing_transport.py`

The exhaustive regression checks 952 atoms across p=5,7,11,13,17,19, including 708 generic paired-conic atoms. The p=13 fixture has t=390, delta=1, crossed levels (92,-92), and alternate A01 levels (390,-390).

**Next:** compose the p-dependent one-anchor estimate with the no-loss B09 paired Bessel decomposition over all (delta,S) phase slices; verify exact phase-slice multiplicity and the global Fourier normalization. Do not claim scalar-eighth closure until this final end-to-end sum is checked.


## 2026-12-02 — checkpoint 12: phase slices are free; endpoint-energy/class-square mismatch isolated

- Audited the full ((delta,S)) resummation.  If each phase slice obeys the local Bessel estimate
  [
  |Z_sigma|le sqrt{E^A_sigma E^B_sigma},
  ]
  then
  [
  sum_sigma |Z_sigma|
  le
  sqrt{sum_sigma E^A_sigma},
  sqrt{sum_sigma E^B_sigma}.
  ]
  Hence no factor equal to the number of (delta)-levels, phase sums (S), A02 code values, or B09 graph-colour classes is lost.  Bounded representation multiplicity only costs the existing absolute constant.
- Therefore the phase-slice count is **not** the remaining global obstruction.
- The real mismatch is structural:
  - paired Bessel outputs a positive atomwise endpoint energy;
  - checkpoint 11 controls a signed p-dependent one-anchor class-square.
  The latter cannot simply replace the former after absolute values.
- Normalization audit: with original root coefficients (u_x), keep the explicit A01 (n^{-4}).  If instead (w_x=u_x/sqrt n), then the eight-root product already absorbs that (n^{-4}).  Do not use both normalizations simultaneously.
- A finite regression records both facts and also the elementary warning that an outer direct-sum (ell^2) bound does not control a coherent scalar sum without another operator step.

Durable:
- `auxiliary/B09/checkpoint-12-phase-slice-summation-and-normalization-audit.md`
- `auxiliary/B09/experiments/b09_phase_slice_normalization_audit.py`

### Next

Do not spend effort counting phase slices.  The next theorem must apply the
alternate-pairing p-colour projection *inside* the B09 bilinear operator, or
prove a joint estimate that keeps the signed class-square before positive
endpoint energies are formed.  The endpoint-alias sectors may be removed
using A05's new row-normalized bounded-fibre feature lemma.
