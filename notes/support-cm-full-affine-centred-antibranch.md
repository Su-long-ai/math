# The complete two-graph null can be subtracted exactly in the full affine CM mixed mode

**Unrestricted scalar E8 OPEN.** This isolates a genuinely centred statistic on the actual same-score original weights. After character and additive-frequency averaging the entire mixed expression measures failure of an involution symmetry of the actual folded rosters, including the exact zero-frequency subtraction. It does not yet force that failure on the off-diagonal scalar excess, and the most immediate integrality lower is a paid exact diagonal.

## 1. The true two-branch difference, including the extra mirror graphs

For each actual pair at exact nonzero score \(s\), write \(X=N_E/s,Y=N_F/s\). At \(p\nmid 6s\) choose affine shifts \(a,b\) by the same rules on the whole true rosters and put
\[
 Z=X+a,\quad V=Y+b,\quad W=-V,\quad U= N_E+as,\quad B=-N_F-bs,\quad
 I_{a,b}=2(U+B)(UB-s^2).
\]
Thus \(I_{a,b}\) is the literal full calibrated integer, not just its shift factor and not a reduced denominator. There is no row-dependent extra common denominator on this chart. Its two zero branches in \((Z,V)\) are \(V=Z\) and \(V=S Z\), where \(S(z)=-1/z\) on \(\mathbb P^1\). Define the genuine companion values
\[
 K=\frac{ZW+1}{Z-W},\qquad L_1=\frac{Z^2+1}{2Z},\qquad L_2=\frac{Z^2+1}{Z^2-1}.
\]
Use the S-stable gate \(G\) obtained by removing \(0,\infty,\pm1\), the roots of \(Z^2+1\) and of both \(J_\pm(Z)=Z^2\pm2Z-1\). Both role inputs \(Z,V\) must lie in \(G\). The pole \(Z=W\) is zero-extended, as are zeros of \(K^2+1\) in multiplicative characters. The gate on shifts applies as a true unary screen of the two separately folded actual rosters. This keeps \((G,S)\) the same for every shift value.

For each \(\chi\) with \(\chi^2\ne1\) (characters of \(\mathbb F_p^\times\), extended by zero), use the **difference** of the two unary corrections from the [full integer mixed family](https://github.com/Su-long-ai/math/blob/c5c0898aa6069b79047072963c5fb1096a41f8fe/notes/original-medium-cm-integer-and-nonprincipal-companion.md):
\[
 {\cal G}_\chi(Z,V)=\chi(K^2+1)
          \left(\overline\chi^{\,2}(L_1)-\overline\chi^{\,2}(L_2)\right).
\]
Averaging over these \(p-3\) characters gives exactly
\[
 {\cal G}_{\rm av}=\frac{p-1}{p-3}\left(
    {\bf 1}_{K^2+1=L_1^2}-{\bf 1}_{K^2+1=L_2^2}\right).
\]
The usual constant and quadratic corrections cancel **including the zero case**: their arguments differ by a nonzero square, so have the same principal and quadratic values. The displayed equality is on the live chart; the common pole is given zero on both sides.

Write \(q(Z)=(Z^2-1)/(2Z)\). Since \(L_1^2-1=q^2,L_2^2-1=q^{-2}\), the four complete graphs in the last display are
\[
 \heartsuit\quad {\cal G}_{\rm av}/c_p
  ={\bf1}_{V=Z}-{\bf1}_{V=S Z}+{\bf1}_{V=\Phi(Z)}
     -{\bf1}_{V=S\Phi(Z)},\qquad
 \Phi(Z)=-\frac{Z(Z^2-3)}{3Z^2-1},\quad c_p=\frac{p-1}{p-3}.
\]
Indeed \(K=-q\) is \(W=-Z\) and \(K=q^{-1}\) is \(W=1/Z\); solving for the two opposite signs gives the last two graphs in the \(V=-W\) coordinate. At range poles these are identities of projective graphs restricted to the given gate, not a choice of affine root at infinity. The graph identities are compatible with zero extension at \(K^2+1=0\) and \(Z=W\). The removed gates include the possible coincident sign choices: \(q^2=1\) gives \(J_+J_-=0\) and \(q^2=-1\) gives \(Z^2+1=0\). In particular **on \(I_{a,b}=0\)** the first two actual graphs survive, with opposite unit coefficients, and no substitute pure additive branch factor is introduced. The projective map \(\Phi\) has degree at most three and commutes with \(S\), by direct substitution.

## 2. Exact null subtraction on the original product measure

For each \(s,p\), let \(\mu\) be the ordinary genuine folded nonnegative weight of the actual normalized \(N/s\bmod p\) (same roster on both physical shores), after any symmetric early masks independent of the shifts. A fixed nonnegative shift window \((\theta_a)\) applied independently to the upper and lower shifts gives the common
\[
                  \nu = \sum_a\theta_a\,{\bf1}_G T_a\mu ,
 \qquad (T_a\mu)(u)=\mu(u-a).
\]
Thus the original actual \(a,b\) product sums are exactly the field pairing against \(\nu\otimes\nu\); no regularization or replacement of the actual weights is involved. On this \(G\) let \(D=I-S\) (where \(S\) now denotes its unitary involution on functions), and \(P f(Z)=f(\Phi(Z))\) with zero extension if \(\Phi(Z)\notin G\). Then \(P S=S P\) and \(\|P\|\le\sqrt3\) by its preimage multiplicity. These properties use the S-stable gate, not that \(\Phi\) preserve all of \(G\) or be a permutation.

Average \(\lambda\) over the whole residue line with the \(\lambda=0\) term extended by zero, and use the actual mixed expression \(e_p(\lambda I_{a,b}){\cal G}_\chi\). Since this average on the actual integer is \({\bf1}_{p\mid I_{a,b}}-1/p\), the exact averaged real sum at that fixed \(p,s\), including the \(-1/p\) term, is
\[
 \frac{c_p}{2}\left\langle D\nu,
           \left[I-\frac{I+P}{p}\right]D\nu\right\rangle .
\]
Indeed the actual two zero graphs give \(c_p\langle\nu,D\nu\rangle=c_p\|D\nu\|^2/2\); the companion difference on the whole field gives \(c_p\langle\nu,D(I+P)\nu\rangle\) by \(\heartsuit\). No usual absolute Schur error \(C_p/\sqrt p\) needs to be subtracted even if the noninvariance is small. For real weights this lies between
\[
 \frac{c_p}{2}(1-(1+\sqrt3)/p)\|D\nu\|^2,\qquad
 \frac{c_p}{2}(1+(1+\sqrt3)/p)\|D\nu\|^2 .
\]
On the complete uniform ordinary abscissa law, the shift window makes \(\nu\) constant on the S-stable gate; hence this actual **joint two-graph null** is precisely zero, not a claim of independent companion signs on zero rows. This statement uses a difference of the corrections; adding them would retain the ordinary two-zero-graph signal instead.

## 3. A real variance formula, and why the first available lower is paid

Even using only a **single common shift \(a\)** for both physical shores (so \(a=b\)), the above statistic averaged over \(a\bmod p\) detects essentially all the true folded variance. Let \(B_s=\sum\mu\), \(\mu_0=\mu-B_s/p\) on the finite line. First use only \(G_0=\mathbb F_p^\times\). Since
\[
 y+a=-1/(x+a)\quad\Longleftrightarrow\quad
 a^2+(x+y)a+xy+1=0
\]
and the congruence has exactly \(1+\chi_2((x-y)^2-4)\) solutions for \(a\), one obtains
\[
 \frac1p\sum_{a\bmod p}\frac12\big\|(I-S){\bf1}_{G_0}T_a\mu\big\|^2
 = (1-1/p)\|\mu_0\|^2-\frac1p
       \langle \mu_0,C_{\chi_2((\cdot)^2-4)}\mu_0\rangle .              \tag{V}
\]
Here \(C_f\) is additive convolution with \(f\). The total mass of the quadratic kernel is \(-1\), so all constant terms cancel exactly. At a nonzero frequency its Fourier transform is the usual Kloosterman sum, by counting \(u+u^{-1}=x\); hence its magnitude is \(\le2\sqrt p\) by Weil. Removing the finite additional S-stable gates from \(G_0\) costs \(O(\|\mu_0\|^2/p)\) on average: at each removed \(z\), the sum of \(|\mu(z-a)-\mu(Sz-a)|^2\) is at most \(4\|\mu_0\|^2\). Thus (V) becomes
\[
            (1+O(p^{-1/2}))\,\|\mu-B_s/p\|^2 .
\]
This is an exact comparison to the **true** distribution of the original abscissae, not a promise of uniformity or of variance. A long fixed-polynomial interval of global integers for \(a\) and for \(\lambda\) simulates these averages over a polynomial-height bank to arbitrary inverse-polynomial error, by residue counts; for any genuinely inverse-polynomial relative variance it selects global integer shifts/frequencies and primewise fixed characters with the same weighted order of centred signal. The displayed finite-field identities themselves have no such approximation error.

The obstacle to using (V) as an automatic over-baseline positive excess: at \(p\asymp U_s\) with unweighted integer folds and \(p\ge2U_s\), the simple integrality inequality \(\|\mu\|^2\ge U_s\) indeed gives \(\|\mu_0\|^2\ge U_s/2\). On a width dyad and a log-weighted prime bank of this scale it reaches order \(T\). But its guaranteed part is precisely the exact same-\((s,N)\) diagonal: in the common \(a\) calibration, the first branch is \(X=Y\). Gross equal-\(N\) pairs of total mass \(O(Ln^4)\), already paid as genuine octets, are amplified by the number of measuring primes. Removing them leaves no such positive implication from integrality; a fold with distinct residues has \(\|\mu\|^2=U_s\) and the off-diagonal first branch is entirely absent. Conversely \(p\) well below the width permits integer folds to be uniform and all the exact centred signal to vanish. The soft shift Fejér window only forces near-baseline off-diagonal contacts; it does not give a lower bound on the **off-diagonal** variance after this subtraction. A new genuine arithmetic estimate on the same weighted \(s,N\) data is required. No unrestricted scalar bound is claimed.

## 4. Nonzero shift and the exact paid-diagonal limitation

The bilinear version of §2 is
\[
 F(a,b)=\frac{c_p}{2}\langle D\nu_a,
            [I-(I+P)/p] D\nu_b\rangle,\qquad
 \nu_a={\bf1}_GT_a\mu .
\]
It keeps the true two calibrated shoulders separately; for \(a-b=j\) the first zero is the actual nonzero-shift congruence \(Y-X=j\bmod p\). For any one fixed \(j\), averaging over \(a\bmod p\) with \(b=a-j\) gives the following comparison at this same actual \(p,s\):
\[
 \frac1p\sum_a F(a,a-j)
   =c_p\left[(1-1/p)\langle\mu_0,T_{-j}\mu_0\rangle
                     +O(p^{-1/2}\|\mu_0\|^2)\right].
\]
In fact the first graph for \(G_0\) gives \((1-1/p)\langle\mu,T_{-j}\mu\rangle\). The second has the same quadratic-in-\(a\) count as in (V), now with discriminant \((x-y+j)^2-4\) in the shifted difference, so its nonconstant convolution multipliers still have magnitude at most \(2\sqrt p\). The adjustment for the additional gates and the exact \(\lambda=0\) term cost \(O(\|\mu_0\|^2/p)\) by Cauchy and §3, now applied to the two different shift vectors. Constant-field contributions cancel. Thus the preselected genuine nonzero short \(j\) can be used without replacing it by \(j=0\), but its known near-baseline mark supply does not assert the sign or size of this centred covariance.

A separate exact identity, requiring no Weil error, is
\[
             \frac{1}{p-1}\sum_{j\ne0}F(a,a-j)
                  =-\frac{F(a,a)}{p-1}.
\]
Here \(\sum_bD\nu_b=0\) because \(\sum_b T_b\mu\) is constant and the gate is S-stable. Allowing a genuine nonzero modular shift therefore yields a **negative** centred average of order \(\|\mu_0\|^2/p\) after averaging \(a\). The exact equal-\(N\) diagonal does **not** occur in the first zero branch for \(j\ne0\), and on the second graph it occurs for at most two \(a\)'s per pair. Its total contribution to this averaged negative statistic is \(O(D_0/p)\) at a given prime, where \(D_0\) is the actual exact-\(N\) pair mass (the frequency correction adds the same or less). Thus the diagonal is not amplified into the \(T\) scale over a weighted polynomial prime bank. The negative identity is still only proportional to the true folded variance divided by \(p\), and offers no unconditional off-diagonal lower.

More generally a nonzero positive semidefinite kernel cannot have its entire exact state diagonal set to zero: if \(\langle e_x,Ke_x\rangle=0\) for every \(x\), then \(K^{1/2}e_x=0\) for every \(x\). So no pure PSD Gram or tensor regrouping can simultaneously kill all equality-diagonal contributions by fiat and retain a nonzero universal positive statement. A proof here either needs an off-diagonal signed contrast, such as the one displayed, with a genuinely large variance supply, or needs an estimate exceeding the actual trace budget after normalization.

[Regression](../experiments/check_support_cm_full_affine_centred_antibranch.js) checks the four complete companion graphs, literal two-branch restriction, direct character averages, exact zero-frequency correction and the folded variance identity on the actual pure and nonpure four-root rosters. It does not replace a new estimate of off-diagonal variance.
