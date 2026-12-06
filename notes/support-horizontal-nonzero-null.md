# The literal horizontal kernel has a square-root spectrum after its genuine unit-field null

For the unreversed physical \(H\) below, every fixed nonzero additive mode has a complete counting operator of norm \(O(q^{3/2})\) **after centering over the nonzero field values**. This pays a power-sized early source-dependent menu of residues on actual weighted same-level rosters with the usual two-raw-slot atom cap. The two actual zero-horizontal axes need not be estimated or postulated to have a uniform mass. This is not a fixed mixed \(H,V\) result or a lower from the unrestricted scalar moment.

## 1. The true word and the correct null

At any odd prime \(q>3\), use the precise [unreversed old expression](https://github.com/Su-long-ai/math/blob/84d799ed2e080fbc5b5abc5c8f43bd6fe8a37b3a/notes/support-old-full-v-restored-horizontal-gram.md):
\[
 H(E,F)=(G-S)\left(\frac{j}{j-r}+\frac{k}{k-s}-1\right).
\]
Here \(E=(x,y;u,v)\) has gaps \(j=x-y,k=u-v\) and upper score \(G=f(x)-f(y)\) for \(f(X)=X^3+\kappa X\); \(r,s,S\) are the corresponding actual target quantities. The lower scores are \(G-t,S-t\), because the **same exact nonzero level** is retained on the two shores. The formulas also make sense at a prime not dividing \(t\); no substitution \(t=0\bmod q\) is made. The prime may be chosen before or after the real level is known; a needed atom cap must hold at this very prime.

Keep nonzero gaps and no denominator hole \(r=j\), \(s=k\). Put
\[
 U=r/j,\quad V=s/k,\quad D=G-S,\qquad
 c(U,V)=\frac1{1-U}+\frac1{1-V}-1
       =\frac{1-UV}{(1-U)(1-V)} .
\]
Then \(H=Dc\), and the two zero axes on the literal chart are exactly \(D=0\) or \(c=0\). Denote the remaining live **nonzero-horizontal** chart by \(\Omega\) (at first with no extra \(\phi\) cuts). For \(a\ne0\) define
\[
 T_a(E,F)=1_\Omega(E,F)\left[e_q(aH(E,F))+\frac1{q-1}\right].
 \tag{1}
\]
The plus sign is forced: the uniform average of a nonprincipal \(e_q(a\cdot)\) over \(\mathbf F_q^\times\) equals \(-1/(q-1)\). We do not impute this mean to actual zero or forbidden pairs. Equivalently a result for the original exponential on its whole live chart is
\[
 \text{actual zero-axis contribution}
  \;-\;\frac{\text{actual live nonzero-weight}}{q-1}
  \;+\;\text{bounded centered remainder}.
 \tag{2}
\]
Any genuine fixed unary gauges remain unary amplitudes; if written inside the exponential, the second term of (2) retains **the same gauges**. The estimate does not substitute a uniform law for the gauge-shifted uncentered labels.

## 2. Three-group convolution with every large principal mode canceled

Complete to the counting group \(\mathbb F_q^\times\times\mathbb F_q^\times\times\mathbb F_q\), using \((j,k,G)\) and \((r,s,S)\) as the two states. The kernel (1) depends only on the group difference, with the corresponding sign convention on \(D\). Its eigenvectors are the group characters indexed by two multiplicative characters \(\eta,\zeta\) and additive frequency \(\rho\). At \(\rho=0\), every eigenvalue is zero: the sum over \(D\ne0\) cancels for each \(c\ne0\), even before using the gap characters. For \(\rho\ne0\) the exact eigenvalue, up to the choice of signs of the frequency indices, is
\[
 \lambda_{\eta,\zeta,\rho}
   =q\,A_{\eta,\zeta}(\rho/a)-\frac{q}{q-1}N_{\eta,\zeta},
\quad
 A_{\eta,\zeta}(c)=
   \sum_{\substack{U,V\ne0,1\\c(U,V)=c}}\eta(U)\zeta(V),
\quad
 N_{\eta,\zeta}=\sum_{c\ne0}A_{\eta,\zeta}(c).
 \tag{3}
\]
Indeed the signed \(D\)-sum at a fixed nonzero \(c\) is \(q1_{\rho=ac}-q/(q-1)\).

For fixed \(c\ne0\), substitute \(A=1/(1-U)\), \(B=1/(1-V)=c+1-A\). The omitted positions in \(A\) are \(0,1,c,c+1\). If both gap characters are principal,
\[
 A_{1,1}(c)=q-4+1_{c=1}+1_{c=-1},\qquad
 N_{1,1}=(q-1)(q-4)+2 .
\]
These give \(O(q)\), not \(O(q^2)\), in (3). If at least one gap character is nonprincipal, the rational multiplicative character has a surviving private simple divisor at one of these four points. For \(c\ne0,\pm1\) both sets of two points are disjoint. At \(c=1\) only the position \(1\) is shared, leaving \(0,2\) private; at \(c=-1\) only \(0\) is shared, leaving \(1,-1\) private. This works for arbitrary orders: express both characters as powers of a generator and a private nonzero exponent is not divisible by its order. [Weil's complete character-sum bound](https://www.pnas.org/doi/10.1073/pnas.34.5.204), equivalently the tame rank-one curve bound, gives \(O(\sqrt q)\) including the bounded omitted points. Moreover
\[
 N_{\eta,\zeta}
 =\left(\sum_{U\ne0,1}\eta(U)\right)
  \left(\sum_{V\ne0,1}\zeta(V)\right)-A_{\eta,\zeta}(0)
 =O(q)
\]
if not both are principal, since the first sum in any nonprincipal character is \(-1\) and the \(c=0\) locus is \(V=1/U\). This proves
\[
                       \Vert T_a\Vert_{\mathrm{op}}\ll q^{3/2}
                       \qquad(a\ne0).                     \tag{4}
\]
All large modes of the conditional null have been explicitly removed. Centering by the principal additive mode while leaving \(D=0\) or \(c=0\) in (1) does not give this calculation.

## 3. Original absolute weights and the further literal live cuts

Use the separately weighted real row measures \(\mu,\nu\), with masses at most one in the chosen normalizing reservoir, and write \(m_L,m_R\) for their largest atoms on the completed gap/score triples. The real rows push down without changing the phase. A raw gap and cubic score give at most two raw midpoints in the field, by
\[
 G=\frac{j}{4}\left(3(x+y)^2+j^2+4\kappa\right),\qquad j\ne0,
\]
and the same for the lower score \(G-t\). Thus any given triple has at most four raw residue quadruples; if \(\epsilon_L,\epsilon_R\) are bounds for the maximum atom of each required two-raw-slot projection then \(m_L\le4\epsilon_L,m_R\le4\epsilon_R\). Different raw residue quadruples cannot be silently identified when a row has a further raw-dependent unary amplitude: on the original physical \(\ell^2\), the pullbacks have norms \(\le\sqrt{m_L},\sqrt{m_R}\) even in that case. With separate one-row weights, (4) implies
\[
   \left|\int\alpha(E)\beta(F)T_a(E,F)\,d\mu(E)d\nu(F)\right|
 \ll q^{3/2}\sqrt{m_Lm_R}
        \|\alpha\|_{L^2(\mu)}\|\beta\|_{L^2(\nu)}.           \tag{5}
\]
No independence between the two raw slots of either row is needed.

Equality or inequality comparisons of a single known source feature \(A(E)\) with a single target feature \(B(F)\) can be further imposed: the equality takes disjoint row/column blocks, so the weighted operator bound does not increase. Independent comparisons at a bounded number of actual recuts work by tuple blocks and inclusion–exclusion. For example one can use the usual horizontal comparison masks from other genuine recuts (\(G_i\ne S\), \(j_i\ne r\), \(k_i\ne s\), \(j_i k_i\ne rs\)) with this single oscillatory kernel. This does not multiply their own edge phases into (1).

For the additional actual B09 chart cuts of a \(\phi\) factor, hold a complete source fixed. A head-score equality restricts one target endpoint to at most three values; the upper or lower cofactor zero lies on a nonzero polynomial of bounded degree in that target pair; the cubic denominator zero does too. For instance the top degree in the varying target pair \(z,w\) of the denominator \((z-x)Q(w,y)-(w-y)Q(z,x)\) is \(zw(w-z)\ne0\) as a polynomial; \(Q(A,B)=A^2+AB+B^2+\kappa\). For the \(N\) cofactor the top term has the nonzero source gap as coefficient. Thus the forbidden set uses \(O(q)\) such raw pair residues, uniformly in the fixed row. The reversed column count follows from the alternating determinant formulas and the corresponding top term in the varying source pair. The same count handles separately prescribed raw or score holes involving one such pair. Their total true absolute mass is \(O(q\min(\epsilon_L,\epsilon_R))\) if both required caps hold (or use only the available shore's cap). Purely unary vertical gates are built into the actual vectors. For bounded tests this error can be charged **once**, not for each menu label. These are true literal cut bounds, not permission to insert an arbitrary coupled mask.

In particular the difference from the honest conditional nonzero-field null on this exact masked source, for every fixed additive \(a\ne0\), is
\[
 O\big(q^{3/2}\sqrt{\epsilon_L\epsilon_R}
                         +q\min(\epsilon_L,\epsilon_R)\big).        \tag{6}
\]
For the usual \(q^{-7/4}\) two-raw-slot caps this is \(O(q^{-1/4})\). The complete condition here is **only** the honest live/nonzero unit law at the same prime. It does not make a tuple of other recuts or a chart-dependent mixed phase independent of this one.

## 4. Source-dependent menus and distinct-edge signed tests

Fix arbitrary \(B_E\subset\mathbb F_q^\times\) of size at most \(J\) per true source, decided before the current target is sampled; it may depend on \(E,t,q\) and any already fixed genuine outer values. Then on the same chart
\[
\begin{split}
 &\left|\int 1_{\rm live,H\ne0}
       \left(1_{H(E,F)\in B_E}-\frac{|B_E|}{q-1}\right)
       \,d\mu(E)d\nu(F)\right|\\
 &\hspace{12mm}\ll
    q^{3/2}\sqrt{J\epsilon_L\epsilon_R}
         +q\min(\epsilon_L,\epsilon_R).                             \tag{7}
\end{split}
\]
To see the \(\sqrt{J}\) rather than \(J\), write \(b_a(E)=q^{-1}\sum_{h\in B_E}e_q(-ah)\). The difference is \(\sum_{a\ne0}b_a(E)T_a(E,F)\) on the initial chart, and \(\sum_a\|b_a\|_{L^2(\mu)}^2\le J/q\). Apply (5) followed by Cauchy–Schwarz over \(a\), and discard the actual \(\phi\) holes on the bounded difference after summing. Likewise for two independently readable menus \(B_E,C_F\) of sizes \(J_L,J_R\), the same statement with \(|B_E\cap C_F|\) uses spectral error \(q^{3/2}\sqrt{\epsilon_L\epsilon_R J_LJ_R}\): expand as the sum over a common label \(h\), and use \(\sum_h \sqrt{\mu\{h\in B_E\}\nu\{h\in C_F\}}\le\sqrt{J_LJ_R}\). Thus under \(q^{-7/4}\) caps, a one-shore menu with \(J\le q^{1/2-\gamma}\) captures a power-small part of the original normalized weight; no predictability assumption on its exact menu values is needed. This is not an estimate relative to an already selected \(1/q\)-scale marked subpopulation unless its own weights satisfy the same hypotheses.

For a fixed simple original vertex graph, one can similarly replace one bounded test on a genuinely live nonzero \(H\)-edge by its uniform nonzero average, at the cost of (6) times its additive Fourier \(\ell^1\) mass. Fix all other vertices at this step; all remaining factors become unary in the two free endpoints or constants, and bounded absolute weights do not increase their atom caps. Iteration compares a bounded product to its conditional unit-field null **keeping the exact pattern of actual live masks**, not treating the masks as independent. The same-edge product of four recuts is not a simple-graph case: the other three phases would remain coupled to both free endpoints. A single prescribed residue has null mass \(O(1/q)\), smaller than the error in (6); no claim of relative individual-residue asymptotics or a lower beating the geometric null is made.

[Reproducible regression](../experiments/support-horizontal-nonzero-null.js): 15,312 direct complete convolution eigenvalues at five primes, 96 principal gap-slice sizes, the actual zero-\(\rho\) cancellation and principal exceptional shifts, and six exact integer physical pairs at fixed \(t=368\) in both \(q\mid t\) and \(q\nmid t\) settings. Five pairs are off both genuine zero axes and check the actual unit-field centering; the zero case is not turned into an active sample.
