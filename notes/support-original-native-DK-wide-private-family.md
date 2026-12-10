# A native-depth-one private cubic block with wide genuine \(K\) and cross-gap censuses

**Unrestricted eighth moment OPEN.** The [Rev. 13 \(D,K\) receiver](https://github.com/Flatseafly/CubicMomentResearch/blob/f318a425e69944d691bdf23b08a985293f305c02/CMR_Community_Release_20261202/02_DK_Fiber.md) is local: fixing both labels pays one quartet. Here is a true polynomial-height obstruction to obtaining a short \(K\)-menu, or a short specified cross-gap menu, merely from a known opposing \(D,K\) and the ordinary native mark \(p\mid D\). The same actual pairs have a live literal \(H',I\) chart. The example is a matched family on one actual \(D\), not a putative eighth-moment surplus, and some *other* projections of these quartets are in fact constant.

## 1. Actual nonpure integer family at every sufficiently large prime

Take the fixed \(f(v)=v^3-21v\), a prime \(p>7\), and \(\lambda=2+2p\). For an integer height parameter \(x>3\lambda\) use the positive physical block
\[
   U_x=(p_1,p_2;q_1,q_2)
       =(x+2\lambda,\ 2x-\lambda/2;\ x-2\lambda,\ 2x+\lambda/2).
\]
There is no change of input alphabet between the two four-root blocks. The two original matched directed chords have gaps \(4\lambda,-\lambda\) and ordinary midpoint sums \(2x,4x\). Their score sum and all four genuine cross gaps are
\[
 \begin{split}
       D &= f(p_1)+f(p_2)-f(q_1)-f(q_2)
                 ={63\over4}\lambda(\lambda^2-4)\ne0,\qquad v_p(D)=1,\\
       (p_1-q_1,p_1-q_2,p_2-q_1,p_2-q_2)
                 &=(4\lambda,\ -x+3\lambda/2,\ x+3\lambda/2,\ -\lambda),\\
       K(U_x)&=4\lambda^2 x^2-9\lambda^4.
 \end{split}
\]
The ordinary signed defect \(p_1+p_2-q_1-q_2=3\lambda\ne0\); all four cross factors are units after deleting finitely many parameter classes. In the equal-signed-sum octet the opposing presentation interchanges its two positive and two negative slots, giving \(D,-D\), and preserving its literal \(K\) (the four factors all reverse signs). Thus these are completions of one exact physical signed score, not just solutions to the single native residue equation.

Fix any \(0<\nu<1\), set \(m=\lfloor p^{1/(1+\nu)}\rfloor\) and use \(x\) in a consecutive interval of length \(m\) starting at \(m^2+10\lambda\). Actual raw heights are \(M\asymp m^2\). All identities in this note hold on this integer interval, not only modulo \(p\). Its residues are distinct for sufficiently large \(p\).

One can keep \(\gg m\) of the original blocks with all physical roots mutually disjoint and unit. In fact all their signed raw and signed-score residues are globally injective across all slots (apart from the tautological two signs of a single slot). First delete the finite exceptional parameter residues where within the same block two constituent raw roots or scores agree up to sign, or a constituent raw root or score is zero. None of these incidences is identically true: the two lane slopes are \(1\) and \(2\), and within a lane the two constants are distinct; for score equality inside one lane the quadratic coefficient of their difference is nonzero. A signed sum has a nonzero leading coefficient. Next make two distinct blocks conflicting if any of their signed physical roots or scores agree, or if they agree on any of the three output functions \(x^2\), \(G(x)=f(p_1)-f(q_2)\), \(J(x)=\sum_{j=1}^2(f(p_j)+f(q_j))/2\) modulo \(p\). Each of these functions is a fixed-degree polynomial of nonzero leading coefficient in \(x\): the last two have coefficients \(-7\) and \(9\) in degree three. Each given block therefore conflicts with only a bounded number of parameters by the degree bound and the injective interval modulo \(p\). Greedy selection yields the stated genuine set. These extra functions are *deletions*, not freely supplied measurements.

## 2. The literal crossed words survive on the same pairs

Use the actual recut \(X=(p_1,q_2;q_1,p_2)\), with two directed chord gaps \(j=-x+3\lambda/2,\ k=-x-3\lambda/2\). The two true chord scores subtract to \(D\), not just to a residue. For \(Y\) at parameter \(y\) let \(r,s\) be the corresponding two gaps and \(C=G(x)-G(y)\) the crossed exact subtotal. Then
\[
         I=C(j-r)ks(k-s)(jk-rs)
\]
is a unit for every distinct retained pair: both individual gaps are units, \(j-r=k-s=y-x\), and \(jk-rs=x^2-y^2\).

For the actual crossed additive reading, reflect the second chord of each recut by \((v_1,v_2)\mapsto(-v_2,-v_1)\). This is a signed presentation of the same real roots, preserves their directed score and gap and hence \(I\), and gives the midpoint sum type on both blocks. The two within-\(X\) crossed gaps for the literal \(H'\) become \(p_1+p_2=3x+3\lambda/2\) and \(q_2+q_1=3x-3\lambda/2\), with analogous gaps at \(y\). The true corresponding first crossed score offset is \(\sum f(p_i)(U_x)-\sum f(p_i)(U_y)=J(x)-J(y)\) because \(D\) is the same exact integer. Substitution in the actual additive ratio therefore gives
\[
       H'=(J(x)-J(y)){x+y\over x-y}.
\]
It is a unit on the same retained pairs, not a different simulated kernel. For fixed \(x\) it is also a polynomial of degree three in \(y\) after canceling \(x-y\), with leading coefficient \(9\). We use the original [live-word orientation convention](https://github.com/Su-long-ai/math/blob/aa770a7634aa9d321a60c58e0c004fa6393f1d1c/notes/support-original-superlinear-unshifted-centered-mode.md#2-a-true-sixteen-orientation-live-bound), applied to these particular physical inputs.

## 3. Exact consequence and limitation

Even if one whole opposing block \(U_x\), its exact \(D,K\), the native depth and the prime are given, its retained target family has \(\gg m\) different \(K\)'s **modulo \(p\)** and \(\gg m\) actual values of each growing crossed gap modulo the same \(p\). This is because the true \(x^2\) labels are injective on the family and the two off-diagonal cross gaps are affine maps of nonzero slope. It follows that **any** \(J_0\)-residue menu (in particular any fixed or adaptively centered consecutive window) on one of these quantities hits only \(O(J_0)\) of the \(\gg m\) true targets per fixed source. Both directions have the same obstruction. At \(J_0=m^\nu\) the relative target count is \(O(m^{\nu-1})\), while the same original \(p\sim m^{1+\nu}\) and exact \(v_p(D)=1\) are unchanged.

Nonprincipal existence alone is not stronger than this obstruction. On the positive unit-weight row of this example with \(N\asymp m\) actual targets, full Haar of the exact live \((H',I)\) phase has second moment at least \(N\) by the genuine target diagonal. The discarded additive-principal or Mellin-order-at-most-two modes cost \(O(N^2/p)=o(N)\) using the trivial pointwise \(N^2\). Thus an actual same-prime fully active mixed mode with row response \(\gg\sqrt N\) coexists with the diffuse \(K\) and crossed-gap censuses. The conclusion only reaches the physical diagonal scale; no above-self effect on a full original excess is inferred. The two original direct gaps \(4\lambda,-\lambda\) are constant, so the example does not rule out an argument that **genuinely supplies and chooses** the best of different raw projections on a power-excess stock. It shows why neither the local \(D,K\) receiver, nor native divisibility plus live words or mere nonprincipal existence supplies a short specified window.


## Verification

[Immutable physical regression](https://github.com/Su-long-ai/math/blob/1d3762eb54acad0e3556af2b8f5f94f0431e226d/experiments/support_original_native_DK_wide_private_family.js), verified in [GitHub Actions run 48563428409, job 149211612062](https://github.com/Su-long-ai/math/actions/runs/48563428409/job/149211612062) at workflow-source SHA 9ac3a1d998a4f4c2f5215ca51e4b3c0a543f5f4e. Across six actual primes it checked 1,759 true exact depth-one candidate quartets and 26,124 distinct ordered pairs kept after signed privacy, all on the same exact \(D\) within each prime. Every resulting original \(H',I\) was live in the stated recut and the actual \(K\) and growing cross-gap residue counts equaled the retained roster size. At \(p=4093\) this leaves 145 genuine private blocks and 580 actual roots; at \(p=127\) an exhaustive native scan checks 15,624 fully nonprincipal mixed characters. The finite evidence checks the physical formulas and gates; the asymptotic degree and height bounds are separate proofs above.
