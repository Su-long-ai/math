# Full same-record native derivative dispersion for every deterministic target-port choice

Status: extends the absolute same-record estimate of [72afd1b1](https://github.com/Su-long-ai/math/blob/72afd1b146c01696596707dd8605fe8c989b55c0/notes/support-native-full-companion-derivative-energy.md) to every choice of two physical target chords. This still does **not** identify the same-record code with the polarized CP20 word, which uses two independent leaves.

Work with the depressed cubic \(P(X)=X^3+\kappa X\) and with the original good inert prime \(q\gg1\). Fix one genuine center at exact level \(h\), with distinct positive roots \(x,x'\) and distinct negative roots \(y_1,y_2\), using the two C02 source ports \(c_i=(x,y_i)\). Write
\[
 j_i=x-y_i,\qquad G_i=P(x)-P(y_i),\qquad A_i=G_i/j_i^2.
\]
All formulas are reduced modulo the actual \(q\). Keep the usual live units and native raw/score privacy; in particular \(x,j_i,G_i,P'(x),P'(y_i)\ne0\) and \(P(x)\ne P(x')\). The exclusions on \(P'\) are fixed unary exclusions. For a chosen target chord \(d_i=(a_i,v_i)\), positive then negative, put
\[
 r_i=a_i-v_i,\quad D_i=P(a_i)-P(v_i),\quad
 C_i=(a_i-x)Q(v_i,y_i)-(v_i-y_i)Q(a_i,x),\quad
 Q(a,v)=a^2+av+v^2+\kappa.
\]
Use the same two original absolute physical labels
\[
 z_i=\frac{r_i(G_i-D_i)}{j_i-r_i},\qquad
 \nu_i=\frac{(P(a_i)-P(x))(j_i^2Q(a_i,v_i)-G_i r_i)}
                   {j_iG_i C_i}.
 \tag{1}
\]
The full code of **one** leaf is
\[
 \Xi(s)=(S(s),z_1(s),z_2(s),\nu_1(s),\nu_2(s)),
 \tag{2}
\]
with \(S\) the literal upper exact pair score. Its reduction modulo \(q\) is injective by the native strip's one-record-per-column condition. All code arguments below use exactly these absolute charts, not relative quotients between two external centers.

**Claim.** For any fixed deterministic choice of the two (not necessarily distinct) physical target chords on each record of a root-private \(K\)-leaf strip, the difference energy of (2) is \(O(K^{3-\eta})\), with an absolute \(\eta>0\) on this bounded chart. The estimate applies with arbitrary old edge deletion and arbitrary nonnegative actual edge weights bounded by \(w_*\), at a factor \(w_*^2\). It yields the same relative weighted companion effective-support gain as §3 of [72afd1b1](https://github.com/Su-long-ai/math/blob/72afd1b146c01696596707dd8605fe8c989b55c0/notes/support-native-full-companion-derivative-energy.md) whenever its genuinely retained first-derivative inventory is near-linear and its old mass near \(w_*K^2\).

## 1. The dimension-descent test

It suffices to verify the following three geometric stages for each choice. Remove only bounded unary raw-root exceptions; native root privacy pays these deletions. (Points on any omitted bounded root sets contribute \(O(K^2)\) to energy by score injectivity.)
1. The full modular code lies on a bounded-degree variety of dimension at most three; any nontrivial bounded-degree toric relation between \(\nu_1,\nu_2\) lowers this to dimension at most two.
2. Requiring both \(\nu_i\) constant lowers the dimension to at most one. Requiring both \(z_i=\alpha_i S+\beta_i\) also lowers the dimension to at most one, with one explicitly treated exception below. There, imposing just the two additive relations gives dimension at most two, and any further nontrivial toric relation gives dimension at most one.
3. A rank-one flat modular coset with nonconstant score, both voltages score-affine and both phases constant has at most boundedly many actual leaves.

Then ordinary graph BSG, followed by projected stabilizer descent in \(\mathbf G_a^3\times\mathbf G_m^2\), gives the fixed-power energy saving exactly as in the proof of 72afd1b1. In sufficiently large characteristic, the bounded-degree connected additive factor is linear: a linear form annihilating the tangent space is everywhere differential-zero by translations, and if nonconstant on the group its restriction to a bounded-degree generic section would have inseparable degree at least \(q\). The toric factor of dimension one supplies a primitive relation of bounded degree. One considers a projected coset with nonzero score direction (native score injection). In dimension three it either has additive dimension one (both score-affine voltages), or toric dimension at most one (the toric relation). In dimension two it has either both phases constant, or both voltages score-affine with a nontrivial toric relation unless both phases are already constant. These stages leave the rank-one coset forbidden by stage 3. All parameter and degree bounds in these steps are uniform. A finite union over the deterministic choice patterns costs only a constant, by the Fourier \(L^4\) triangle inequality on the exact-score/port group.

## 2. Shared positive target root, distinct negative roots

This is precisely 72afd1b1; the common target pole there is a pole of the shared positive root. It applies to both possible target positive choices and either assignment of the distinct negative roots.

## 3. Shared negative target root, distinct positive roots

Write the targets as \((a_1,v),(a_2,v)\), so \(S=P(a_1)+P(a_2)\). The three active variables suffice. For generic fixed \(v\), each \(\nu_i\) is nonconstant in \(a_i\) separately: specialize \(v=y_i\), giving \(C_i=(a_i-x)P'(y_i)\) while the numerator factors as a cubic times a quadratic. The exceptional fixed \(v\)'s are bounded in number and cost boundedly many leaves. This proves the first two toric dimension assertions. At fixed generic \(v\), each \(z_i\) has a true simple finite pole at \(a_i=v+j_i\). In addition
\[
 z_i\sim P(a_i),\qquad z_i-P(a_i)\sim j_i a_i^2
 \quad (a_i\to\infty,\ v\ \mathrm{fixed}).
\]
As in the shared-positive proof, a putative positive-dimensional fibre at fixed \(v\) in the two affine-voltage relations has either a zero slope (fix the corresponding own variable and use the other finite pole), or both slopes nonzero. In the latter case one finite pole forces the other variable to infinity; leading order then forces its affine slope to be \(1\), while the nonzero quadratic correction cannot equal a bounded function of the first variable. Thus both affine restrictions cut to dimension at most one.

For the final flat, a putative curve with nonconstant shared \(v\) has a place where \(v\) has a pole. If \(a_i\) also has a pole, the constancy of \(\nu_i\) forces it to have the same order as \(v\) and a primitive cube-root ratio; otherwise (1) has a pole. Indeed unequal positive orders give an uncancelled \(a_i^3v^2\) or \(a_i^5\) over a term of order at most \(a_i v^2\) or \(a_i^2v\), respectively. Equal positive order and a nonprimitive ratio give an uncancelled order-five numerator over order at most three. With a primitive ratio, \(C_i\) has genuine order three, and (1) forces
\[
 Q(a_i,v)=A_i r_i+O(1),\qquad z_i\sim D_i\sim A_i r_i^2.
\]
Here and below \(O(1)\) in a place expansion means bounded at that place. If \(a_i\) is bounded instead, \(z_i\sim -P(v)\). Hence if both positives are bounded, \(S\) is bounded but \(z_i\) has a pole; if exactly one is unbounded, \(S\) has order three and the corresponding \(z_i\) has order two; if both are unbounded, \(S\sim 2P(v)\) while both \(z_i\) have order two. All three contradict the required affine-voltage identities. Curves with fixed \(v\) are already bounded by native raw privacy.

## 4. Disjoint genuine target chords

Use both positive and both negative roots, so
\[
  D_1+D_2=h,\qquad S=P(a_1)+P(a_2).
\]
The active source has dimension three. At fixed \(t=D_1\), the two chord pairs lie on the separate difference curves \(P(a_1)-P(v_1)=t,\ P(a_2)-P(v_2)=h-t\). On either curve with a fixed difference, at a primitive infinity place \(r_i\to\infty\), \(D_i\) stays bounded, \(Q=D_i/r_i=O(1/r_i)\), and (1) gives a genuine pole of \(\nu_i\). Every component of the **live** difference curve has such a place. Indeed for nonzero \(t\) the plane cubic is irreducible: a line factor with nonzero direction at infinity would have \(v=\omega a+c\), \(\omega^3=1\), with the quadratic coefficient forcing \(c=0\), and comparison of constants then forces \(t=0\); a vertical line is impossible. The primitive infinity points are simple on that cubic. At \(t=0\) the diagonal is excluded, and every component of the remaining cofactor conic also has one of its primitive infinity directions. Thus at each fixed \(t\) the constant-\(\nu_i\) fibres are bounded, and the two-variable toric claim follows by varying one difference-curve factor independently of the other at generic \(t\).

Put \(L_1=G_1-t,\ L_2=G_2-h+t,\ B=L_1+L_2=P(x)-P(x')\ne0\). The additive maps at fixed \(t\) are \(z_i=L_i r_i/(j_i-r_i)\). For fixed \(t\) with \(L_1L_2\ne0\), at least one nonzero affine slope, together with the other affine voltage, imposes a nontrivial equation on the independent gaps, so no fixed-\(t\) component has dimension two; the two zero slopes fix the two gaps. If \(L_i=0\), then \(L_j\ne0\). A nonzero \(i\)-slope would fix \(S\), a nonconstant function on the product of two live difference-curve components. If the \(i\)-slope is zero, the \(j\)-relation either fixes its gap (zero \(j\)-slope), or fixes \(P(a_i)\) once the other chord is fixed. These exceptional fixed-\(t\) fibres also have dimension at most one. At generic \(t\), if one slope is zero, its gap becomes fixed, and the other gap cannot be free: a direction with \(r_i=\infty\) forces \(P(a_i)=\infty\) while \(z_i\) is bounded. In particular the two affine relations can have a dimension-two component dominating the \(t\)-line only if both slopes are nonzero and its generic fibre is a curve.

Suppose such a curve exists over the algebraic closure of the \(t\)-function field. Write \(z_2=\mu z_1+\gamma\) for the induced affine relation; \(\mu,\gamma\) are constants in the original coefficient field, not functions of \(t\). At a place where \(r_1\to\infty\), \(a_1\to\infty\) in a primitive direction and \(z_1\to-L_1\), so \(S\) is bounded and \(a_2\) must have a pole as well. Keeping \(D_2\) fixed forces \(r_2\to0\) or \(r_2\to\infty\): the former is the parallel branch \(v_2/a_2\to1\); the latter is primitive. Therefore \(-\mu L_1+\gamma\in\{0,-L_2\}\) as a function-field identity. Since \(L_1\) is not constant and \(\mu\ne0\), this forces \(z_1+z_2=-B\), whence
\[
 r_2=j_2(1+L_2/L_1)-(L_2/L_1)(j_2/j_1)r_1.
\]
Both chords are now primitive at that place. For \(S\) to be bounded, their leading positive roots must cancel cubically. This allows only finitely many fixed ratios \(r_2/r_1\) (the three \(-1\) cube roots times ratios of the two primitive gap factors). But the displayed ratio \(-(L_2/L_1)(j_2/j_1)\) is genuinely nonconstant in \(t\), since \(B\ne0\). Contradiction; the two affine relations cut dimension to at most one.

Finally, on a flat with both phases constant some positive root must have a pole to make \(S\) nonconstant. For each unbounded positive root the same order comparison as in the shared-positive proof gives a primitive constant ratio \(\omega_i=v_i/a_i\), and
\[
 D_i\sim A_i(1-\omega_i)^2 a_i^2,\qquad z_i\sim D_i.
\]
One potential loophole is a bounded second positive root with unbounded second negative root. There \(D_2\sim -v_2^3,\ z_2\sim D_2\). Since \(D_1+D_2=h\), the two \(z_i\) then have the same order \(2\,\mathrm{pole}(a_1)\), while \(S\) has larger order \(3\,\mathrm{pole}(a_1)\); the affine identities still fail. If both roots of the second chord are bounded, \(D_1+D_2\) cannot stay fixed. Thus the only remaining case has both positives unbounded with equal pole order (forced by the two displayed \(D_i\) leading terms). Let \(\ell\) be the leading ratio \(a_2/a_1\). If the leading cubic of \(S\) cancels, \(\ell^3=-1\), and fixed \(h\) additionally requires
\[
 A_1(1-\omega_1)^2+A_2(1-\omega_2)^2\ell^2=0.
\]
Cubing and using \((1-\omega)^6=-27\) gives \(A_1^3+A_2^3=0\). Since \(q\) is inert, \(A_2=-A_1\). If \(S\)'s leading cubic does not cancel, its order is three and both \(z_i\)'s have order two, already impossible.

When the leading cubic of \(S\) does cancel, the two affine relations would force \(S\) to have order two, and force the two voltage slopes to be opposite since their order-two leading terms are opposite by \(D_1+D_2=h\). Thus \(z_1+z_2\) must be constant. But exactly
\[
 z_i=(D_i-G_i)\left(1+\frac{j_i}{r_i-j_i}\right),
\]
so at the next order
\[
 z_1+z_2=h-G_1-G_2+j_1 A_1 r_1+j_2 A_2 r_2+O(1).
\]
As \(A_2=-A_1\), constancy forces leading gap ratio \(r_2/r_1=j_1/j_2\). Meanwhile the fixed-level compatibility and \((1-\omega)^2=-3\omega\) give \(\ell^2=\omega_1/\omega_2\), and \(\ell^3=-1\) gives \(\ell=-\omega_2/\omega_1\). Therefore the leading ratio \(\ell(1-\omega_2)/(1-\omega_1)\) equals \(+1\) if \(\omega_1\ne\omega_2\), and \(-1\) otherwise. The former forces \(j_1=j_2\), impossible for the two distinct actual source negatives. The latter forces \(j_2=-j_1\), so \(y_1+y_2=2x\). Now \(A_2=-A_1\) gives \(Q(x,y_1)=Q(x,y_2)\); their difference is \((y_1-y_2)(x+y_1+y_2)=3x(y_1-y_2)\). This contradicts the fixed unary \(x\ne0\) and native distinct negative roots. All disjoint-chord poles are thus covered.

## 5. The identical target chord is used at both ports

Now write \(a_1=a_2=a,\ v_1=v_2=v,\ r_1=r_2=r,\ D_1=D_2=D\). The omitted two roots are irrelevant to the code except through \(S\) and can be ignored for dimension upper bounds: \((S,a,v)\) suffice.

For toric independence on the two-dimensional active plane, the prime divisor \(a=x\) has valuation one in both \(\nu_i\). Indeed the common \(P(a)-P(x)\) has a simple zero and \(C_i|_{a=x}=-(v-y_i)P'(x)\) is not identically zero. A monomial constant would thus have exponents summing to zero. On this divisor the ratio of \(\nu_1,\nu_2\), after the common factor is removed, is the ratio of linear factors in \(v\) with distinct zeros. The factors are
\[
 v+x+y_i+A_i,\qquad x+y_i+A_i=\frac{2x^2+xy_i+\kappa}{x-y_i}.
\]
As a function of \(y_i\) the latter is Möbius with nonzero derivative numerator \(P'(x)\). This rules out any nontrivial relation (bounded exponents and large characteristic suffice).

Both constant phases cut the active plane to dimension zero after the bounded exceptional \(a\)'s (at a generic fixed \(a\), each \(\nu_i\) is nonconstant in \(v\), as in §2). Otherwise a nonconstant \(a\) curve admits an \(a\) pole; both phases constant imply a primitive leading ratio and \(Q=A_i r+O(1)\). If \(A_1\ne A_2\) this is impossible. If \(A_1=A_2\), the two phase numerators other than their common \(P(a)-P(x)\) are exactly proportional. Yet their ratio remains nonconstant:
\[
 \frac{C_2}{C_1}=1+\frac{(y_2-y_1)a(a+v)+O(r)}{a v(v-a)+O(r^2)} .
 \tag{3}
\]
At primitive infinity the first correction has order exactly \(1/r\), so the purported constant ratio is impossible. This proves the requisite dimension-one cut in \((S,a,v)\); a final rank-one coset can then retain only a bounded menu of active chords, which by native raw privacy retains boundedly many actual leaves.

For the two affine voltage restrictions, if at least one slope is nonzero, eliminate \(S\). The resulting linear combination of \(z_1,z_2\) is nonconstant on the active plane: the distinct finite voltage poles \(r=j_i\) are genuine for generic \(a\), and \(j_1\ne j_2\). This cuts the active dimension to at most one; \(S\) is determined. If both slopes are zero, write the two voltages as fixed values \(Z_i\). The two identities
\[
 D=(G_i+Z_i)-Z_i j_i/r
\]
determine \(r\), hence at most boundedly many active chords, unless
\(G_1+Z_1=G_2+Z_2,\ Z_1j_1=Z_2j_2\). In the latter exception \(D=D_0-E/r\) and there can be an active curve. Every such live curve projecting nontrivially onto \(r\) has a primitive \(r=\infty\) place. This follows directly by balancing \(D=rQ\), with \(a=v+r\) so the quadratic leading equation \(3(a/r)^2-3(a/r)+1=0\) has the two distinct primitive directions. Both \(\nu_i\)'s have genuine poles of order \(\mathrm{pole}(r)\), so a common toric relation must have exponent sum zero. Their ratio is not constant there: the ratio of the two remaining factors \(j_i^2Q-G_i r\) has constant leading term plus \(O(1/r^2)\), since \(Q=D/r=O(1/r)\), whereas (3) has its nonzero \(1/r\) correction. Thus any further toric restriction cuts the active curve to a finite set. This is exactly the exception allowed in the dimension-descent test.

## 6. What this does and does not transfer

This proof allows arbitrary deterministic per-record choices of physical chords, including both ports choosing the same chord. It uses one fixed genuine center, the original root and score masks, and the two actual absolute labels read on every *same* leaf. It does not make two genuinely independent CP20 leaves equal. In the original constant-loss C02 split, left and right roles at a fixed center are exclusive, so the swapped walk cannot simply be inserted into the same polarized operator. A genuine signed lower, an original many-direction jointly complete supplier, or a proved independent-leaf correspondence is still required for a scalar transfer.

[Exact coefficient and primitive-pole regression](https://github.com/Su-long-ai/math/blob/c3e610bec7213ec15306f40fe73c3de8883d30b3/experiments/check_native_companion_all_role_poles.py).
