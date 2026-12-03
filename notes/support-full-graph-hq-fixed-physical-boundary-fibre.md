# The full native graph-voltage/quotient fibre is constant at one true boundary root

**Proved for the actual CP11/CP47 two-leg record phase at the original first prime, with no target-score tag.** Fix one true source record, one actual root in any specified target boundary slot, and the full graph labels \((H,Q)\), \(Q\ne0\). On the live native chart there are at most 150 ordered target residue tuples, uniformly in the source, the boundary slot, both labels and the cubic linear coefficient. Original raw residue injection gives the same physical cap. This is a full-Haar one-port Hilbert–Schmidt bound on the exact original weights if the graph boundary shown by the port is that real target root; it is **not** a coherent lower or a fourth-moment upper for the common-boundary product.

## 1. Original score rows, two-leg order, and shared characters

Let \(f(X)=X^3+\kappa X\) in a field of characteristic \(p>3\). Use the original CP11 score-positive directions
\[
 c_1=(x,y),\quad c_2=(x',y'),\qquad
 d_1=(a,b),\quad d_2=(a',b').
\]
At the true old \(p\mid t\), the two \(c_i\) scores equal \(G\), and the two \(d_i\) scores equal \(D\). Thus \(\delta=G-D\) is precisely the original CP11/CP12 crossed-level residue. We require \(G,D,\delta\ne0\) and the old raw, gap and live-chart flags; in particular, for each corresponding pair of chords the two same-slot endpoint differences are nonzero. **The physical old negative transition is \((d_2,c_2)\), not the forward second port with both binary orientations reversed.** If the ambient record notation writes the second chord with score \(-G\), its endpoints must be flipped before reading them as \(c_2\).

For one port \(P=(X,Y),d=(u,v)\), put \(j=X-Y,\ r=u-v,\ R=u-X,\ S=v-Y\) and
\[
 Z_P(d)=\frac R{S-R},\qquad
 \theta(P,d)=
 \frac{(f(u)-f(X))\bigl(j^2 B_f(u,v)-Gr\bigr)}
 {jG\bigl(RB_f(v,Y)-SB_f(u,X)\bigr)},
 \quad B_f(l,m)=l^2+lm+m^2+\kappa .
\]
The actual source-target reversal identities are \(W_{\rm gr}(d,P)=-W_{\rm gr}(P,d)\) and \(\theta(d,P)=-(G/D)\theta(P,d)\). Consequently on the same eight roots
\[
 \boxed{H=\delta(Z_{c_1}(d_1)-Z_{c_2}(d_2)),\qquad
 Q=\theta(c_1,d_1)\,\theta(d_2,c_2)
   =-\frac GD\,\theta(c_1,d_1)\theta(c_2,d_2).}                 \tag{1}
\]
The reversal factor here is **\(-G/D\)** as in CP47's single-leg Eq. (4); reverse the displayed \(-h/g\) in its Eq. (8) with \(g=G,h=D\). On each fixed \((g,h)\) block either is a unit scalar, but use (1) for full physical label comparisons.

[CP12](https://github.com/Su-long-ai/math/blob/research/aux-b09-anchored-conic-incidence/auxiliary/B09/checkpoint-12-phase-slice-summation-and-normalization-audit.md) has a genuine physical \(\delta,-\delta\) partition retaining the exact lift and row factors. Taking the **common** original character in the two opposed legs of the [paired B09 Bessel formula](https://github.com/Su-long-ai/math/blob/research/aux-b09-anchored-conic-incidence/auxiliary/B09/paired-cofactor-phase-bridge.md) gives \(\chi(Q)\) exactly in the consistent CP11 orientation. [C04 CP47](https://github.com/Su-long-ai/math/blob/research/c04-codegree-transfer/notes/c04-literal-graph-voltage-signed-two-port-placement.md) Eqs. (6)–(13) places precisely \(e_p(\xi H)\chi(Q)\) in the native compressed tensor on fixed original score rows, with opposite additive signs on the two reoriented forward legs. This is not the single-leg shape voltage \(r/(j-r)\), the CP44 chord voltage \(\delta r/(j-r)\), or the A03 companion product \(W_\square\). In CP47 its fixed-\(H\) Fourier synthesis is legal, but selecting that carrier has a cost. CP12's positive Bessel resummation is not a coherent signed lower.

## 2. Constant fibre at a genuine boundary slot

Work over the algebraic closure. Fix, for example, the coordinate \(a\) of \(d_1\). Suppose a positive-dimensional live component with prescribed \(H,Q\) remained and take an irreducible curve inside it. If \(b\) were constant, then \(D\) and \(Z_{c_1}(d_1)\) would be constant, and the \(H\)-equation would fix \(Z_{c_2}(d_2)\). A fixed projection line through \(c_2\) meets the target chord cubic in only finitely many points: \(f(a')-f(b')=D\) is irreducible for \(D\ne0\). Indeed in gap \(r'\) and centre \(m'\) it is the double cover \((m')^2=D/(3r')-(r')^2/12-\kappa/3\), whose right side has a simple pole at zero. Thus \(b\) is nonconstant.

Take a pole of \(b\) on the normal projective curve, of order \(k>0\), and let \(v_0\) be its valuation. Then \(D=f(a)-f(b)\) and \(\delta=G-D\) have pole order \(3k\). Since \(a-x\) is a nonzero constant, \(Z_1=Z_{c_1}(d_1)\) has zero order \(k\). By (1), \(Z_2=Z_1-H/\delta\) has that same zero order, also when \(H=0\). For the other port write \(R_2=a'-X_2,\ S_2=b'-Y_2\). Since \(R_2/S_2=Z_2/(1+Z_2)\), \(v_0(R_2)=v_0(S_2)+k\). At least one of \(a',b'\) must have a pole by their score. Therefore \(b'\) has the dominant pole; comparing \(D=f(a')-f(b')\) gives pole order \(k\) for \(b'\), and \(R_2\) is a valuation unit. On **each** port the first target coordinate is now finite with \(R\) a valuation unit, and the second has pole order \(k\). The first term \(RB_f(v,Y)\) in the denominator of \(\theta\) has pole order \(2k\), its second term has order at most \(k\), and the numerator has order at most \(2k\). Both quotient phases are finite there, so \(Q\) in (1) has a zero. This contradicts the prescribed nonzero constant.

If instead the fixed endpoint is \(b\), the same irreducibility first shows that \(a\) varies. At a pole of \(a\) of order \(k\), \(Z_1+1=(b-y)/(S_1-R_1)\) has zero order \(k\), so \(Z_2+1\) has the same order. Now \(S_2/R_2=(1+Z_2)/Z_2\) forces \(a'\) to have pole order \(k\) and \(S_2\) to be a valuation unit. On each port the first target coordinate has pole order \(k\), the second is finite with \(S\) a unit. The two numerator factors of \(\theta\) have pole orders \(3k\) and \(2k\); \(-SB_f(u,X)\) dominates the denominator at pole order \(2k\). Both \(\theta\)'s have pole order \(3k\), and \(Q\) retains pole order \(3k\) even after multiplying by \(G/D\). Again \(Q\) is not constant. Fixing a slot of \(d_2\) interchanges the two sides of the subtraction in \(H\), giving the same argument. No relation among the pure cubes of the source coordinates, nor any exception among boundary values satisfying the live flags, is needed.

After fixing one target root, the remaining three variables satisfy the common score equation of degree three and the cleared \(H,Q\) equations of degrees at most five and ten. Their live intersection is zero-dimensional by the two pole arguments. Affine Bézout on the isolated live components gives the claimed \(3\cdot5\cdot10=150\) bound; components in the removed denominator locus are irrelevant. Use the same clean raw injection if lifting to true physical targets; without it one must retain the actual residue-lift multiplicities. If one of four possible target boundary slots is chosen deterministically rather than fixed, multiply by at most four. Complete record reversal changes \(H\) to \(-H\) and leaves \(Q\) unchanged by the one-port reversal lemma, so the same result applies when analyzing the opposite shore.

## 3. Exact place where the fixed-boundary gain is legal

Let the actual positive port retain edge \((r,s)\) with its old weight \(w_{r,s}\), and let \(a=a(r,s)\) be its real target boundary root. At the old \(p\), denote \(k_{\xi,\chi}(r,s)=e_p(\xi H(r,s))\chi(Q(r,s))\). With \((r,0)\) and \((r,\sigma)\) the original cross-code partial-sum coordinates, form the left matrix \(X^{\rm gr}_{\xi,\chi}\) by taking the same physical port sums with this **full** CP47 atom multiplier. In \((a,r)\) fixed, full additive/multiplicative Haar keeps only equal \(H,Q\) among those leaves. Each such cell has at most 150 physical leaves, so Cauchy gives
\[
 \boxed{\mathbb E_{\xi,\chi}\|X^{\rm gr}_{\xi,\chi}\|_{HS}^2
 \ \le\ 300\sum_{(r,s)\ \mathrm{left}} |w_{r,s}|^2}
\]
for a fixed boundary slot: each physical leaf belongs to one untagged and one code-tagged column. This is valid for arbitrary fixed complex head coefficients (or Hilbert-valued edge decorations) and masks independent of \(\xi,\chi\). It uses **no** extra \(\delta\) output coordinate, changes none of the old pads, and does not pretend to inspect literal \(H,Q\) on an A03 native-\(W_\square\) Fourier transform.

There are two different arities to keep separate. The original [C08 CP20](https://github.com/Su-long-ai/math/blob/main/checkpoints/c08-joint-collision-two-port-schatten-factorization.md) is a **three-record** walk \((s,r,u)\) with independent exterior records; its typed old \(\zeta\) was a single crossed-edge multilevel voltage. [C04 CP100](https://github.com/Su-long-ai/math/blob/main/notes/c04-cp98-retraction-actual-two-port-arity.md) rules out treating a **same-leaf** companion derivative as the other exterior record's old phase. One can instead explicitly mount the actual CP47 full-atom phase on **each** independent leaf of that same original positive walk carrier, on a sector where the full charts are live. This defines a legitimate parallel operator \(K^{\rm gr}=X^{\rm gr} D_{\rm code}Y^{\rm gr}\) with identical positive principal mass on that sector; it is **not** an identification of its spectrum with the old CP20 single-crossed-edge spectrum. Its full-Haar lower by joint-word partition is \(\Theta_{\rm live}^{\,2}/[p(p-1)]\) in the original CP20 walk units, where \(\Theta_{\rm live}\) is the actual principal Hilbert–Schmidt square. No stronger coherent mass lower has been supplied here. In particular, \(Y^{\rm gr}\) uses the same frequencies as \(X^{\rm gr}\), and the displayed Hilbert–Schmidt estimate does not control \(X^{\rm gr}\) on an arbitrary frequency-adaptive deterministic-vector input, nor does it multiply with an independently averaged right-port bound. A closure in this new fully literal shared kernel needs a higher mixed moment or a genuine improved common-frequency (synthesis) bound.

[Finite regression](../experiments/check_support_graph_boundary_joint_hq_fibre.js): nine full target-field enumerations on selected same-score sources over \(p=13,17,19\) (pure and nonpure), maximum observed mixed-slot fibre 9. An older true \(p=503,\ \kappa=-3985023,\ t=-4008404988\) atom with full raw root bank \((1020,1012;262,246)\to(1004,988;265,233)\) gives \((H,Q)=(198,27)\) in both direct CP11 and equation (1) conventions. The finite check does not replace the pole proof or assert that all its finite-field enumerations lift to integer records. Scalar eighth remains **OPEN**.
