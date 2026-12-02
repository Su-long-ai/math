# B02 checkpoint 01 — exact second digit on a fixed-slope conic

**Status:** the next-digit identity, its pivot/singularity classification, a fixed-coordinate injectivity bound, and the two-crossing dependency audit are proved. This is a local interface theorem, **not** a closure of the unrestricted scalar eighth.

## Source pin and live context

- Owned branch at start of this round: \`research/aux-b02-conic-lift\`, HEAD \`792af678b1bfa5c2c870be0521b5771879d0af8f\`.
- Task protocol: \`auxiliary/2026-12-02/B02.md\`, blob \`17b72990be79e6ff362d183f715b27459bb75746\`.
- Shared two-switch input: \`notes/support-two-switch-conic.md\`, blob \`9ff18d6cc5e3b40ef6aa1f3b21135f8ff383b776\`.
- Main cofactor/row-colour bridge: \`notes/integrator-cofactor-row-color-jacobi-bridge.md\`, blob \`ce755e7b738a9f963859c08255d0130eecf398c6\`.
- Current main synthesis: \`checkpoints/integrator-main-agent-synthesis-2026-12-02.md\`, blob \`0161eab201cb8911f7365708e095e6f4141bb5d4\`.
- Relevant live owner heads read this round: A01 \`7f497bb\`, A02 \`675a4f6\`, A03 \`afe6d4f\`, A04 \`d2b2b67\`, A05 \`1bd2c3d\`, A06 \`8c182fc\`, A07 \`af04906\`, A08 \`5d75f13\`, A09 \`e49ca29\`.
- Issues #1–#10 and their current branch logs were read. The global residual remains OPEN. A05's current bad cell is superlinear in tiny first-prime rows; A08 rules out a sublinear fixed-slope/fixed-\(\Omega/g\) fibre claim by a genuine linear family. This checkpoint therefore proves only a **supplied-coordinate fibre** statement, not an unconditional fixed-\(\alpha\) saving.

Throughout, \(P(X)=aX^3+bX^2+cX+d\in\mathbb Z[X]\), \(a\ne0\), \(p>3\), \(p\nmid a\), and the physical roots lie in an interval of length \(M\). Write
\[
q(u,v)=a(u^2+uv+v^2)+b(u+v)+c,
\qquad P(u)-P(v)=(u-v)q(u,v).
\]
For a record \((x,y,z,w)\), set
\[
j=x-y,\quad J=z-w,\quad q=q(x,y),\quad q'=q(z,w),
\quad t=jq-Jq'.
\]
Assume \(p\mid t\), \(jJ\not\equiv0\pmod p\), and fix the canonical representative \(\alpha\in\{1,\ldots,p-1\}\) of \(j/J\bmod p\). The conic and crossing analysis below uses \(\alpha\ne1\), since the diagonal chart \(\alpha=1\) is already paid in shared-input §1; the fibre bound (8) itself also holds at \(\alpha=1\). Put
\[
\kappa=t/p,\qquad
u=(j-\alpha J)/p,\qquad v=(q'-\alpha q)/p.
\]

## 1. Exact lift: there is one second digit, not two

Direct expansion gives the integer identity
\[
\boxed{\kappa=uq-Jv.} \tag{1}
\]
Indeed,
\[
jq-Jq'=(\alpha J+pu)q-J(\alpha q+pv)
=p(uq-Jv).
\]
Thus the residue \(\kappa\bmod p\) is the exact next digit of the original \(p\)-divisibility condition. The congruence \(q'\equiv\alpha q\pmod p\) is already forced by \(t\equiv0\pmod p\) and \(J\not\equiv0\pmod p\); it is not a second independent condition to count.

Changing the integer representative \(\alpha\mapsto\alpha+hp\) changes
\[
(u,v)\mapsto(u-hJ,\ v-hq)
\]
and leaves \(uq-Jv=\kappa\) invariant. The exact carry is therefore representative-independent.

## 2. Diagonalized Taylor lift on the anchored conic

Fix the physical anchor \(w\), and write
\[
Y=y-w,\qquad r=z-w,\qquad x=w+Y+\alpha r+pu.
\]
The first-digit condition is
\[
F_\alpha(w,Y,r):=
P(w+Y+\alpha r)-P(w+Y)-P(w+r)+P(w)
\equiv0\pmod p. \tag{2}
\]
Choose residue representatives \(Y_0,r_0\) and write
\[
Y=Y_0+pv,\qquad r=r_0+ps.
\]
Set
\[
\bar x=w+Y_0+\alpha r_0,\quad
\bar y=w+Y_0,\quad
\bar z=w+r_0,
\]
and
\[
A=P'(\bar x),\quad B=P'(\bar y),\quad C=P'(\bar z).
\]
Since \(F_\alpha(w,Y_0,r_0)\) is divisible by \(p\), cubic Taylor expansion modulo \(p^2\) gives
\[
\boxed{
\kappa\equiv
\frac{F_\alpha(w,Y_0,r_0)}p
+(A-B)v+(\alpha A-C)s+A u
\pmod p.
} \tag{3}
\]
This is the full next-digit equation when the three physical lift digits \(v,s,u\) are all allowed to vary. Its coefficient vector is
\[
(A-B,\ \alpha A-C,\ A).
\]

### Fixed-radius chart and its pivot

For the physical chart in which \(w,z\) (hence the actual \(r\)) are supplied, choose \(L\in\mathbb F_p\) and an integer representative, and write
\[
Y=Lr+pm,\qquad j=\alpha r+pu.
\]
With
\[
X=w+(L+\alpha)r,\qquad Y_*=w+Lr,
\]
put \(A=P'(X)\), \(B=P'(Y_*)\), and
\[
F_L(w,r)=P(X)-P(Y_*)-P(w+r)+P(w).
\]
Then the same exact second digit diagonalizes to
\[
\boxed{
\kappa\equiv \frac{F_L(w,r)}p+A u+(A-B)m\pmod p.
} \tag{4}
\]
The two lift variables are now explicit: \(u\) is the \(x\)-lift and \(m\) is the \(y\)-lift.

- If \(A\ne0\), supplying \(w,z,y\) (so \(m\) is known) determines \(u\bmod p\), hence determines the physical \(x\)-lift uniquely whenever its admissible \(u\)-interval has length \(<p\). The interval length is at most \(2(M-1)/p\), so this holds in the critical regime \(p=M^{1-o(1)}\).
- If \(A-B\ne0\), supplying \(w,z,x\) determines \(m\bmod p\), hence the physical \(y\)-lift uniquely under the same interval condition.
- If a chosen pivot coefficient vanishes, its corresponding lift is genuinely free: \(A=0\) leaves \(u\) free but the \(m\)-pivot works if \(B\ne0\); \(A-B=0\) leaves \(m\) free but the \(u\)-pivot works if \(A\ne0\).
- If neither pivot works, then \(A=B=0\). This is the fixed-radius Hensel-singular branch. Since \(P'\) is a nonzero quadratic modulo \(p\) and \(\bar x-\bar y=\alpha r\ne0\), \(\bar x,\bar y\) must be the two distinct critical residues of \(P'\). For fixed \(w,\alpha\), there are at most two ordered choices, hence at most two residue choices of \(r\) and \(L\). At the critical scale, each residue has only \(B_0:=1+M/p=M^{o(1)}\) physical lifts, so this exceptional chart costs at most \(O(B_0^3)\) records per anchor, i.e. \(M^{o(1)}\) per \(w\). If \(P'\) has a double root, this branch is empty because \(\bar x\ne\bar y\).

When \(m,u\) are both unsupplied and \(A(A-B)\ne0\), equation (4) still has a one-dimensional tangent direction:
\[
(\Delta m,\Delta u)=(A,\,-(A-B))
\]
lies in its kernel. Thus one second digit does **not** determine both physical lifts. This is the free variable that must not be hidden by a dimension count.

### The full three-coordinate singularity

In (3), the entire lift differential vanishes exactly when
\[
A=B=C=0.
\]
Because \(P'\) has at most two roots and \(\bar x\ne\bar y\), this forces \(\bar z=\bar x\) or \(\bar z=\bar y\): a cross-endpoint collision. If all three residues \(\bar x,\bar y,\bar z\) are distinct, the full lift map is nonsingular and at least one of the three physical lift coordinates is a valid pivot. The fixed-radius singularity \(A=B=0\) can be regularized by allowing the \(r\)-lift \(s\) to vary when \(\alpha A-C=-C\ne0\).

## 3. Geometric conic degeneracy is not the same as lift singularity

Let
\[
\sigma=b/(3a),\qquad
K=c/a-b^2/(3a^2),\qquad
w_0=w+\sigma,\quad y_0=y+\sigma.
\]
After depressing the cubic, (2) is
\[
3\alpha(y_0+\alpha r/2)^2
=(1-\alpha^3/4)r^2+3w_0r+3w_0^2+(1-\alpha)K. \tag{5}
\]
Write \(U=y_0+\alpha r/2\), \(A_2=1-\alpha^3/4\), and \(C_0=3w_0^2+(1-\alpha)K\). The discriminant of the quadratic on the right is
\[
D_\alpha(w)
=9w_0^2-4A_2C_0
=(\alpha-1)\{3(\alpha^2+\alpha+1)w_0^2-(\alpha^3-4)K\}. \tag{6}
\]
The projective conic matrix in \((U,r,1)\) has determinant \(-3\alpha D_\alpha(w)/4\). Hence \(D_\alpha(w)\ne0\) gives a smooth conic. For fixed \(\alpha\), \(D_\alpha(w)=0\) has at most two anchor residues unless it vanishes identically; the latter occurs exactly when
\[
K=0,\qquad \alpha^2+\alpha+1=0.
\]
In that exceptional pure-cubic/cube-root case, (5) splits into the two lines
\[
y_0+\alpha r/2=\pm\alpha(w_0+r/2),
\]
equivalently
\[
(y_0=\alpha w_0,\ x_0=\alpha z_0)
\quad\text{or}\quad
(x_0=-\alpha w_0,\ y_0=-\alpha z_0).
\]
This is a **geometric** degeneration, not automatically a Hensel-singular lift. In this identically split case \(P'(X)=3aX^2\); since \(\bar x-\bar y=\alpha r\ne0\), \(A,B\) cannot both vanish. Thus the fixed-radius second digit still has a pivot on both split lines. More generally, \(D_\alpha(w)=0\) must not be discarded wholesale: only the actual zero-pivot locus in (3) or (4) is Hensel-singular.

## 4. Supplied-coordinate injectivity theorem

Fix \(\alpha\), a nonzero physical gap \(J=z-w\), an exact first-chord cofactor \(Q=q(x,y)\), and the exact quotient \(\kappa=t/p\). Then every record in this fibre has
\[
j=\alpha J+pu,\qquad
q'=\frac{jQ-p\kappa}{J},
\qquad
J\mid uQ-\kappa. \tag{7}
\]
Let \(d=\gcd(Q,J)\). If \(d\nmid\kappa\), the fibre is empty. Otherwise \(u\) lies in one residue class modulo \(|J|/d\). Since \(|j|\le M-1\), its admissible interval has length at most \(2(M-1)/p\). Therefore the number of possible \(u\)'s is at most
\[
1+\frac{2(M-1)d}{p|J|}.
\]
For each \(u\), both \(j\) and \(q'\) are fixed. For fixed \(j,Q\), the equation
\[
q(y+j,y)=3ay^2+(3aj+2b)y+(aj^2+bj+c)=Q
\]
has at most two integer solutions. For fixed \(J,q'\), the analogous equation for \(w\) also has at most two. Consequently
\[
\boxed{
\#\{(x,y,z,w):(\alpha,J,Q,\kappa)\text{ fixed}\}
\le
4\left(1+\frac{2(M-1)\gcd(Q,J)}{p|J|}\right).
} \tag{8}
\]
This is a genuine fixed-coordinate injectivity bound. In particular it is \(O(1+M/p)=M^{o(1)}\) at the live first-prime scale. It does **not** bound the number of distinct \((J,Q)\) fibres in a whole \((p,t,\alpha)\)-cell; that aggregate support is still open. The bound is compatible with A08's sharp linear fixed-slope family.

## 5. Two crossing descriptions: second digits are dependent

The crossed pairing is
\[
k=x-z,\quad \ell=y-w,\quad
S=q(x,z),\quad S'=q(y,w).
\]
It has the same exact scalar:
\[
t=jq-Jq'=kS-\ell S'. \tag{9}
\]
On the finite crossed chart \(\ell\not\equiv0\pmod p\), let \(\beta=k/\ell\bmod p\) and write
\[
k=\beta\ell+pU,\qquad S'=\beta S+pV.
\]
Then
\[
\boxed{\kappa=US-\ell V.} \tag{10}
\]
But (10) is **not** a second independent next-digit condition: subtracting (1) and (10) gives exactly
\[
uq-Jv-(US-\ell V)
=\frac{jq-Jq'-(kS-\ell S')}{p}=0.
\]
The numerator vanishes identically for the same four roots. Counting (1) and (10) as two independent congruences would double-count the single scalar \(t/p\).

The gap carries are themselves linked by
\[
\boxed{p(U-u)=(\alpha-1)J-(\beta-1)\ell.} \tag{11}
\]
The cofactor carries obey another exact compatibility. With \(d_0=z-y\),
\[
S-q=d_0\{a(x+y+z)+b\},\qquad
q'-S'=d_0\{a(y+z+w)+b\},
\]
so
\[
\boxed{
p(v-V)
=(\beta-\alpha)q
+d_0\{\beta[a(x+y+z)+b]+a(y+z+w)+b\}.
} \tag{12}
\]
Equations (11)–(12) are root-coordinate compatibility identities, not extra \(t/p\) conditions. The projective chart \(\ell=0\) is handled by swapping the crossed numerator/denominator; the exact identity (9) remains valid.

**Conclusion of the crossing audit:** there is one exact second digit \(\kappa\), with two coordinate descriptions. Any future gain must come from independently supplied physical coordinates or an aggregate incidence theorem, not from counting both expressions for \(\kappa\).

## 6. Regression and exponent ledger

The standard-library regression is in \`second_digit_lift_checks.py\`. It checks the Taylor expansion, both crossing carry identities, the conic discriminant, the full singular-locus classification, the identically split lines, and the supplied-coordinate fibre bound.

Observed exact checks:
- 239 randomized integer-lift / crossing records;
- 47,556 conic-discriminant identities;
- 39,580 finite-field singular-locus checks;
- 1,570,696 identically-split-line checks;
- exhaustive physical fibre audits at \((p,M)=(5,5),(7,7),(11,11),(13,13),(7,10),(11,15)\); all tested \((\alpha,J,Q,\kappa)\)-fibres had size \(1\), within (8).

These are regressions, not an asymptotic proof; the proof of (3), (8), and the crossing dependencies is algebraic and exact.

## 7. What remains open and the next test

1. **Aggregate support:** on one fixed \((p,t,\alpha)\)-cell, bound or construct the number of distinct physical mixed labels \((J,Q)\). Equation (8) reduces record multiplicity to this support, but does not bound the support itself.
2. **A08 calibration:** test the linear affine extremizer against the \((J,Q)\) code; do not seek \(o(n)\) fixed-\(\alpha\) fibres.
3. **Crossing incidence:** use (11)–(12) jointly with the actual root set and A01/A02's near-injective exact codes. Do not reuse (10) as an independent \(t/p\) constraint.
4. **Singular/short-gap split:** isolate \(A=B=0\), short \(J\), and large \(\gcd(Q,J)\) explicitly; compare the remaining gcd mass with A07's derivative-conductor and A05's fixed-\(T\) primitive-matrix selections.

The next discriminating experiment is to enumerate/construct critical-height sets with a fixed \((p,t,\alpha)\), and measure the support and multiplicity of \((J,Q)\), while retaining four distinct roots and the genuine first-prime units. A power-saving support theorem or a superlinear counterfamily would decide whether this local lift interface advances the main residual.


## 8. A08 calibration: the mixed-label support is genuinely linear and the second switch is still the same carry

The critical-height A08 taxicab family is an exact sharpness test for (8), not merely a modular toy. Take
\[
p=10007,\quad
A_0=(5661696,10893168,54336,2808),\quad
v=(289,78,2809,2808),
\]
and the greedy root-disjoint parameter set
\[
R=\{1,\ldots,100\}\setminus\{\text{conflict deletions}\},
\qquad |R|=88.
\]
For \(r\in R\), set \(X_i(r)=pA_{0,i}+rv_i\). Then all 352 roots are pairwise distinct modulo \(p\), and
\[
t=P(X_1)-P(X_2)-P(X_3)+P(X_4)=p^3C_0,\qquad
C_0=-1111111014653925143040.
\]
Every record has the same first switch
\[
\alpha=211,\quad
u=\frac{j-211J}{p}=-16103880,
\]
and the exact cofactor carry is
\[
v_{\rm carry}
=-48810860280(918120p+37r).
\]
Thus \(\kappa=t/p=p^2C_0\) is common. The 88 actual records have 88 distinct \(J\)'s and 88 distinct \(Q=q(x,y)\)'s, with the exact support relation
\[
J=51528p+r,
\]
\[
\boxed{
Q=112147J^2-29979860182272J+6909310765597097212992.
}
\]
Each \((J,Q,\kappa,\alpha)\)-fibre in this selected family has exactly one record. Therefore the aggregate \((J,Q)\)-support at fixed \((p,t,\alpha)\) can be linear in the number of physical roots; no \(o(n)\) support theorem is possible. This calibrates (8) at its natural sharp linear scale rather than contradicting it.

The crossed switch is also fixed throughout this family:
\[
\beta=\frac{x-z}{y-w}\equiv \frac{12}{13}\pmod p,
\]
which is \(3080\) at \(p=10007\). Its exact carries are
\[
U=-33536701440+840r,
\]
\[
V=-2703324r^2-60018848141616r-996363997535636024256.
\]
The two crossed carry descriptions satisfy (11)–(12) record by record. Hence even on a family with two distinct fixed switch ratios, the crossed second digit supplies no independent scalar condition: it is the same \(\kappa\) in a different physical coordinate chart.

The exact regression now checks this A08 calibration, both switch ratios, both carry identities, the parabolic \((J,Q)\)-support, and the root-disjointness certificate. Independent local execution of the standard-library checks gave:
- 239 randomized Taylor/crossing lift cases;
- 47,556 conic discriminant identities;
- 39,580 finite-field singular-locus checks;
- 1,570,696 split-conic checks;
- six exhaustive fixed-fibre audits, with maximum observed fibre size one;
- the A08 calibration: \(p=10007\), 88 records, 352 pairwise residue-disjoint roots, 88 distinct \((J,Q)\) labels, \(\alpha=211\), \(\beta=3080\).

These are finite regressions only. The exact identities and fibre bound above are proved algebraically; no asymptotic aggregate support estimate is claimed.

## 9. Updated B02 successor

The local second-digit interface and its crossing dependency audit are complete. Do not try to extract a second independent congruence by counting both switch charts. Do not try to improve the linear support scale to sublinear; A08 rules that out at critical height.

The next discriminating target is now the genuinely superlinear case that A05/A02 need: on one fixed \((p,t)\), determine whether the common-\(\alpha\) cells can support more than \(n^{1+o(1)}\) distinct physical mixed labels \((J,Q)\) while retaining the one-carry, \(p\)-unit primitive-matrix and shared-root conditions. In particular:
1. split \(v_p(t)=1\) from the A08 affine depth-three model;
2. preserve the exact \((J,Q,u,v)\) labels and their crossed compatibility (11)–(12);
3. compare the resulting physical matrix with A02's reduced determinant \(p\mid s_0a_0-r_0b_0\), without replacing the correlated cubic endpoint maps by arbitrary \(2\times2\) matrices;
4. either prove a superlinear-support obstruction under those hypotheses or construct a non-affine depth-one counterfamily.

The live global proof remains open; this checkpoint closes only the B02 local lift and identifies the exact next incidence problem.


## 10. Third chart: the A02 primitive determinant is the same exact carry

There is a third useful pairing, distinct from both difference charts. In the depressed coordinates used by A02, let
\[
f(X)=X^3+\mu X,\quad
s_+=x+w,\quad r_+=y+z,
\]
\[
A_+=x^2-xw+w^2+\mu,\qquad
B_+=y^2-yz+z^2+\mu.
\]
Then
\[
t=f(x)-f(y)-f(z)+f(w)=s_+A_+-r_+B_+.
\]
Assume \(p\nmid r_+\), and put
\[
\lambda=s_+/r_+\pmod p,\quad
m=(s_+-\lambda r_+)/p,\quad
n=(B_+-\lambda A_+)/p.
\]
Since \(p\mid t\), \(n\) is an integer and the same exact next digit is
\[
\boxed{\frac tp=mA_+-r_+n.} \tag{13}
\]
This is precisely A02's pair-sum / primitive-determinant chart.

The three gap carries are tied by the exact identities
\[
\boxed{
\begin{aligned}
p(U-u)&=(\alpha-1)J-(\beta-1)\ell,\\
p(m-u)&=(\alpha-1)J-(\lambda-1)r_+,\\
p(m-U)&=(\beta-1)\ell-(\lambda-1)r_+.
\end{aligned}} \tag{14}
\]
Thus the three projective slopes satisfy the common residue constraint
\[
(\alpha-1)J\equiv(\beta-1)\ell
\equiv(\lambda-1)r_+\pmod p.
\]
The A02 determinant chart is not a third independent \(t/p\) condition.

There are also exact cofactor carry transitions from the two difference charts into the A02 chart. With
\[
q_{xy}=x^2+xy+y^2+\mu,\quad
S_{xz}=x^2+xz+z^2+\mu,
\]
one has
\[
\boxed{
p(n-v)
=(\alpha-\lambda)q_{xy}
+(y+w)\bigl[(y-z-w)-\lambda(w-y-x)\bigr],
} \tag{15}
\]
and
\[
\boxed{
p(n-V)
=(\beta-\lambda)S_{xz}
+(z+w)\bigl[(z-y-w)-\lambda(w-z-x)\bigr].
} \tag{16}
\]
These follow by direct subtraction of the relevant quadratic chord cofactors. They retain the actual shared endpoints; no independent-root substitution is involved.

### A08 three-chart calibration

On the \(p=10007\), 88-record A08 family above, the A02 sum ratio is fixed as
\[
\lambda=8476.
\]
Its exact carries are
\[
m=-92785379400-2445r,
\]
\[
n=-6061155r^2+106859049318000r
-2716337518047475822080.
\]
For every selected physical record, the original, crossed, and A02 sum charts all return the identical integer \(t/p=p^2C_0\). The regression checks (13)–(16) on 1,000 randomized genuine integer records and on all 88 A08 records.

**Strategic consequence.** B02 now supplies the exact carry transition into A02's physical primitive matrix. This is a useful coordinate bridge, but it must not be advertised as three independent congruences. The only possible gain comes from a theorem about the joint physical support of the three linked charts, especially under the common-\(T\), \(p\)-unit and tiny-row restrictions.


### Primitive normalization of the A02 chart

On the trimmed A02 branch, write
\[
g=\gcd(s_+,r_+),\quad h=\gcd(A_+,B_+),\quad
s_+=gs_0,\ r_+=gr_0,\ A_+=ha_0,\ B_+=hb_0.
\]
Then
\[
T=s_0a_0-r_0b_0=\frac{t}{gh}.
\]
If \(p\nmid gh\) and \(p\mid t\), then \(p\mid T\), and the sum-chart slope is also the primitive slope
\[
\lambda\equiv s_0/r_0\equiv s_+/r_+\pmod p.
\]
Define
\[
m_0=(s_0-\lambda r_0)/p,\qquad
n_0=(b_0-\lambda a_0)/p.
\]
The exact primitive determinant digit is
\[
\boxed{\frac Tp=m_0a_0-r_0n_0.} \tag{17}
\]
In the unnormalized chart \(m=gm_0,\ n=hn_0\), so (13) is exactly \(t/p=gh(T/p)\). This is the cleanest B02-to-A02 interface: the second digit is the quotient of the primitive determinant by the genuine first prime, not an additional independent equation.

The regression now checks this normalization on randomized genuine integer records with \(p\nmid s_+r_+A_+B_+\). The identity is algebraic and follows directly from the definitions; the regression only audits signs, divisibility and coordinate conventions.


## 11. The true second digit is the normal derivative of the rank-one cone

The determinant form exposes exactly what the second digit measures. For the fixed-\(\alpha\) difference chart, form
\[
M_-=
\begin{pmatrix}
j&J\\
q'&q
\end{pmatrix},
\qquad \det M_-=t.
\]
Modulo \(p\), its first column is \(\alpha\) times its second column. With
\[
(j,q')=\alpha(J,q)+p(u,v),
\]
the exact determinant expansion is
\[
\boxed{\frac tp=uq-Jv.} \tag{18}
\]
This is the differential of the \(2\times2\) determinant in the lift direction \((u,v)\) at the rank-one matrix modulo \(p\).

The same statement holds for the crossed chart \(M_\times\), with \((\beta,U,V)\), and for the A02 primitive matrix
\[
M_+=
\begin{pmatrix}
s_0&r_0\\
b_0&a_0
\end{pmatrix},
\qquad \det M_+=T,
\]
where
\[
(s_0,b_0)=\lambda(r_0,a_0)+p(m_0,n_0),
\qquad
\boxed{\frac Tp=m_0a_0-r_0n_0.} \tag{19}
\]

Consequently the depth-one branch has a clean transversality criterion:
\[
\boxed{p\parallel t
\iff
uq-Jv\not\equiv0\pmod p
\iff
m_0a_0-r_0n_0\not\equiv0\pmod p.} \tag{20}
\]
Equivalently, the first-order lift vector is not parallel to the nonzero second column of the rank-one matrix. If \(p^2\mid t\), the second digit vanishes and the lift is tangent to the determinant cone modulo \(p\); a higher digit is then needed. This determinant-cone tangency is distinct from the geometric singularity of the anchored conic classified in §2–3.

This distinction matters for the counterexample search. A08's affine family has
\[
t=p^3C_0,\qquad p\nmid C_0
\]
outside its finite exceptional prime set. It therefore lies in the higher-tangent branch:
\[
t/p=p^2C_0\equiv0\pmod p.
\]
Its linear \((J,Q)\)-support is a sharp obstruction to sublinear claims in general, but it does **not** obstruct a theorem restricted to \(p\parallel t\). This is exactly the depth-one non-affine regime A08 has identified as the next stress test.

The regression now separates 1,000 randomized records into \(p\parallel t\) and \(p^2\mid t\) cases and checks (18)–(20), alongside the primitive A02 normalization. The observed split is finite evidence only; (18)–(20) are exact determinant identities.


## 12. Why the known affine obstruction is trapped at depth three

This can be seen directly from the line-lift equations, rather than treated as an unexplained feature of the A08 example. Put
\[
F(X)=X_1^3-X_2^3-X_3^3+X_4^3
\]
and fix a direction \(v\) with \(F(v)=0\). Expanding gives
\[
F(A+rv)=F(A)
+3r\sum_i\epsilon_i A_i^2v_i
+3r^2\sum_i\epsilon_i A_iv_i^2,
\quad \epsilon=(1,-1,-1,1).
\]
Thus a whole affine line lies on one exact level precisely when
\[
\sum_i\epsilon_i A_i^2v_i=0,\qquad
\sum_i\epsilon_i A_iv_i^2=0. \tag{21}
\]
The second equation is a hyperplane in \(A\); on that hyperplane, the first quadratic form has radical containing \(v\), because \(F(v)=0\). Its projective zero locus is therefore a pair of lines over the algebraic closure (two planes in the affine cone). When these two components are rational, choose generators \(A_0,B_1\). Every line-basepoint on either component is of the form \(sA_i+rv\), and homogeneity plus (21) gives
\[
\boxed{F(sA_i+rv)=s^3F(A_i).} \tag{22}
\]
So, outside the fixed primes dividing \(F(A_0)F(B_1)\), every nonzero level in either rational affine-plane family has \(p\)-adic valuation divisible by three. No member of these fixed-direction affine families can lie in \(p\parallel t\).

For A08's direction \(v=(289,78,2809,2808)\), the two rational plane generators are exactly
\[
A_0=(5661696,10893168,54336,2808),
\]
\[
B_1=(89375114,156,761941946,761538024),
\]
with
\[
F(A_0)=-1111111014653925143040,\quad
F(B_1)=10795878628160705404416.
\]
Both satisfy (21), and \(F(v)=0\). The regression checks (22) for several exact integer \(s,r\), as well as \(p\nmid F(A_0)F(B_1)\) at \(p=10007\).

This is the structural reason the A08 affine model has depth three. It also sharpens the next B02/A08 target: a depth-one counterfamily cannot be obtained by merely changing the basepoint inside either of these two fixed-direction affine planes. It must change the direction across the family, leave the affine-line locus, or use a genuinely non-affine curve on the fixed cubic level.


## 13. A genuine depth-one affine stress test when the depressed linear coefficient is nonzero

The pure-cube A08 depth-three obstruction does not extend unchanged to every depressed cubic \(f(X)=X^3+\mu X\). There is an exact fixed-slope example with \(p\parallel t\), a smooth anchored conic, and linearly many root-disjoint records.

Take
\[
f(X)=X^3+\mu X,\qquad \mu=799328841,
\]
\[
A=(40214,2258,2333,2611),\qquad v=(1,9,10,12).
\]
For \(\epsilon=(1,-1,-1,1)\), the exact line conditions are
\[
\sum_i\epsilon_i v_i^3=0,
\]
\[
\sum_i\epsilon_i A_i v_i^2=0,
\]
\[
3\sum_i\epsilon_i A_i^2v_i+\mu\sum_i\epsilon_i v_i
=3(2\mu)-6\mu=0.
\]
Consequently, for every integer \(r\),
\[
\boxed{
f(A_1+r)-f(A_2+9r)-f(A_3+10r)+f(A_4+12r)
=t_0,
}
\]
where
\[
t_0=95587833434720.
\]

Choose
\[
p=9767.
\]
It is prime, \(p\equiv2\pmod3\), and
\[
t_0/p=9786816160\equiv8684\pmod p,
\]
so \(p\parallel t_0\). The first switch is exactly fixed:
\[
j=x-y=37956-8r,\qquad J=z-w=-278-2r,
\]
\[
\boxed{j-4J=39068=4p,\quad \alpha=4,\quad u=4.}
\]
For \(q(a,b)=a^2+ab+b^2+\mu\), the second carry is
\[
\boxed{
v_{\rm carry}=\frac{q(z,w)-4q(x,y)}p=-945214-182r,
}
\]
and the true second digit is
\[
\boxed{
t_0/p=4q(x,y)-Jv_{\rm carry}.
}
\]
It is nonzero modulo \(p\), as required for a transverse depth-one lift.

Greedily select \(R\subset\{1,\ldots,\lfloor\sqrt p\rfloor\}\) so that the four residues
\[
A_i+r v_i\pmod p,\quad i=1,2,3,4,
\]
are pairwise disjoint across all selected parameters. The exact scan gives
\[
|R|=82,\qquad |\text{physical roots}|=328.
\]
All 82 records have:
- the same exact \(t_0\), the same prime \(p\), and the same slope \(\alpha=4\);
- four distinct roots modulo \(p\);
- \(p\)-unit \(j,J,q(x,y),q(z,w)\);
- 82 distinct nonzero first-prime score rows \(g=j q(x,y)\bmod p\);
- 82 distinct exact \(J\)'s and 82 distinct exact \(q(x,y)\)'s.

The anchored conic is genuinely smooth on every selected record:
\[
D_4(w)=9(21w^2-20\mu)\not\equiv0\pmod p.
\]
Both fixed-radius Hensel pivots \(P'(x)\) and \(P'(x)-P'(y)\) are nonzero for all 82 records. Thus this is not a conic-singular or repeated-residue artefact.

The ambient height is \(M=40312\), so
\[
M/p=4.127\ldots,\qquad n^2/p=11.015\ldots,\quad n=328.
\]
This is a finite critical-height calibration, not an asymptotic counterexample. It proves that, for general depressed cubics with nonzero \(\mu\), the hypotheses “fixed \(\alpha\), smooth conic, \(p\parallel t\), nonzero second digit, and true root separation” still allow linear many records. Therefore B02 must aim at a linear-scale upper bound or at the extra cross-row/cycle structure needed for the global superlinear contradiction; a sublinear fixed-\(\alpha\) fibre claim is false in this generality.

There is also an exact factorization behind the chosen depth-one point. Put
\[
D=(A_1-A_2)-4(A_3-A_4),\quad U=A_2,\quad V=A_3.
\]
On the line-lift locus \(A_1-81A_2-100A_3+144A_4=0\), \(2\mu=A_1^2-9A_2^2-10A_3^2+12A_4^2\), one has
\[
A_1=\frac{36D-45U+44V}{35},\qquad
A_4=-\frac{D-80U-96V}{140},
\]
and direct substitution gives
\[
\boxed{
t_0=
\frac{D(47D-120U+108V)(2717D-3720U+3348V)}{78400}.
}
\]
For the displayed point,
\[
D=39068=4p,\quad
47D-120U+108V=1817200\equiv538\pmod p,
\]
\[
2717D-3720U+3348V=105558880\equiv6911\pmod p.
\]
The denominator is a \(p\)-unit. Thus \(p\parallel t_0\) is certified directly by the factorization, not inferred numerically. This also shows how the fixed-slope congruence \(j-4J=D\equiv0\pmod p\) coexists with a genuinely nonzero second digit. 

The regression records the full integer construction, all 328 distinct root residues, the 82 score rows, the exact carry, the discriminants, and the nonzero Hensel pivots. The pure-cube case \(\mu=0\) remains distinct: §12 explains why its fixed-direction affine-line families are confined to the depth-three branch.


## 14. Infinite positive-root depth-one family (strengthening §13)

The single \(p=9767\) example extends to an explicit infinite family; the modulus need not be held fixed. Let \(p\) run over primes
\[
p\equiv2\pmod{35},\qquad p>1000,
\]
excluding the finitely many primes dividing \(4749\cdot147219\). There are infinitely many such primes by Dirichlet's theorem.

Set
\[
U=2258,\quad V=2333,\quad
A_1=\frac{2(72p+521)}{35},\quad
A_2=U,\quad A_3=V,\quad
A_4=-\frac{p-101152}{35},
\]
and
\[
\mu=\frac{3(494p^2-50656p-2505889)}{175}.
\]
The congruence \(p\equiv2\pmod{35}\) makes all four \(A_i\) and \(\mu\) integers. Direct substitution gives
\[
A_1-81A_2-100A_3+144A_4=0,
\]
\[
A_1^2-9A_2^2-10A_3^2+12A_4^2=2\mu,
\]
and, for \(v=(1,9,10,12)\),
\[
F_\mu(A+rv)=F_\mu(A)=t_p
\]
for every integer \(r\), where \(F_\mu(X)=X_1^3-X_2^3-X_3^3+X_4^3+\mu(X_1-X_2-X_3+X_4)\), and
\[
\boxed{
t_p=\frac{p(47p-4749)(2717p-147219)}{1225}.
}
\]
Since \(p\nmid1225(47p-4749)(2717p-147219)\), we have \(p\parallel t_p\).

To put every physical root in the positive integers, translate all four coordinates by
\[
H_p=\max(0,1-A_4),\qquad B_i=A_i+H_p.
\]
This simply conjugates the depressed cubic to the general monic cubic
\[
P_p(X)=(X-H_p)^3+\mu(X-H_p)
=X^3-3H_pX^2+(3H_p^2+\mu)X+\text{constant};
\]
the four-term value \(t_p\), all root differences, and the exact carry identities are unchanged. The height of all selected roots is \(M_p\le 7p\) for sufficiently large \(p\).

Now take \(1\le r\le L=\lfloor\sqrt p\rfloor\). Remove the at most six values where two of the four slots collide modulo \(p\), and the at most ten further values where one of the four roots, \(j\), \(J\), \(q_p(x,y)\), or \(q_p(z,w)\) vanishes modulo \(p\). Each is a nonzero polynomial of degree at most two in \(r\), so the total deletion is bounded independently of \(p\). On the remaining parameters form the conflict graph: \(r\sim s\) if one of the four residues \(B_i+r v_i\) equals one of \(B_j+s v_j\) modulo \(p\). For each fixed \(r\), each ordered slot pair \((i,j)\) excludes at most one \(s\), since every \(v_j\) is a unit modulo \(p\). Thus the graph has maximum degree at most 16, and a greedy independent set \(R_p\) satisfies
\[
\boxed{|R_p|\ge (L-16)/17\gg\sqrt p.}
\]
The \(4|R_p|\) physical roots are pairwise distinct modulo \(p\).

For every \(r\in R_p\), put
\[
(x,y,z,w)=(B_1+r,B_2+9r,B_3+10r,B_4+12r).
\]
The fixed switch is exact:
\[
j-4J=4p,\quad j=x-y,\quad J=z-w,
\]
so \(\alpha=4\) and \(u=4\). For
\[
q_p(a,b)=a^2+ab+b^2-3H_p(a+b)+3H_p^2+\mu
\]
the second carry
\[
v_r=\frac{q_p(z,w)-4q_p(x,y)}p
\]
is integral and satisfies
\[
\boxed{\frac{t_p}{p}=4q_p(x,y)-Jv_r,\qquad
\frac{t_p}{p}\not\equiv0\pmod p.}
\]
All four roots, both gaps and both cofactors are \(p\)-units by construction. The first-prime score \(g(r)=j q_p(x,y)\pmod p\) is a nonconstant cubic in \(r\) with leading coefficient \(-728\), a unit for \(p\equiv2\pmod{35}\). Hence each score has at most three preimages and
\[
|\{g(r):r\in R_p\}|\ge |R_p|/3\gg\sqrt p.
\]

Therefore, along an infinite sequence with
\[
M_p\asymp p,\qquad n_p=4|R_p|\asymp\sqrt p,
\]
there are \(\gg n_p\) genuine root-disjoint, fixed-\((p,t_p,\alpha)\), smooth-depth-one records with nonzero second digit. This is an asymptotic linear lower-bound family, not a superlinear counterexample. It decisively rules out any \(o(n)\) fixed-slope estimate under just the local B02 hypotheses, even for positive physical roots and \(p\parallel t\). The main successor must use additional cross-row reuse, common-\(T\) determinant structure, or cycle-richness; the linear matching boundary is now asymptotic rather than a one-prime artefact.

The regression was extended to the first 12 primes in this progression. Direct exact-integer evaluation gave respectively 27, 34, 32, 40, 38, 36, 35, 38, 43, 43, 44, and 47 selected records, with four times as many distinct physical roots in each case. The smallest selected count divided by \(\sqrt p\) was approximately \(0.74\) in this finite sample; the proof guarantee above is the weaker uniform \(\gg\sqrt p\). These checks are finite corroboration only; infinitude and the greedy lower bound are proved by Dirichlet and the degree-16 conflict argument.


## 15. Compatibility with the main fixed-\(T\) route: this is a matching boundary, not a cycle obstruction

The family in §14 is deliberately sparse in its physical incidence graph. The greedy selector makes all \(4|R_p|\) endpoints globally disjoint, so its four-root records form a matching (a 4-uniform matching if each record is viewed as one hyperedge). It cannot supply a rainbow cycle.

It also survives the common primitive-determinant selection at the expected linear scale. In the depressed coordinates before the common translation, define
\[
s=x+w,\quad r_+=y+z,\quad
A_+=x^2-xw+w^2+\mu,\quad
B_+=y^2-yz+z^2+\mu,
\]
\[
g_0=\gcd(s,r_+),\qquad h_0=\gcd(A_+,B_+),\qquad
T=\frac{t_p}{g_0h_0}.
\]
Because \(g_0h_0\mid t_p\), there are at most
\[
d(t_p)^2=p^{o(1)}
\]
possible ordered pairs \((g_0,h_0)\). Pigeonholing the \(\gg\sqrt p\) records leaves
\[
\boxed{p^{1/2-o(1)}=n^{1-o(1)}}
\]
records with one exact common \((g_0,h_0,T)\). The \(p\)-unit conditions in §14 ensure \(p\nmid g_0h_0\), hence \(p\mid T\), and the fixed switch/carry data remain common after this selection.

This is a useful calibration of the global handoff:
- a fixed-\(T\), \(p\)-unit, common-lift family can still contain \(n^{1-o(1)}\) records;
- no contradiction follows, because the physical-root hypergraph is a matching;
- the main A05 threshold is genuinely superlinear and cycle-rich, so the needed theorem should exploit repeated root use / edge-disjoint rainbow cycles rather than merely count records in one fixed-\(T\) cell.

Thus the new infinite family strengthens the sharp lower boundary but does not weaken the current main-agent priority. It rules out a linear-to-sublinear local shortcut and makes cycle-richness the essential extra hypothesis to isolate.


### Executed regression after the infinite-family addition

The complete standard-library script was downloaded from the owned branch and executed locally after the final selector edits. It exited successfully. In addition to the pre-existing checks, the 1,000-record three-chart sample split into 904 depth-one and 96 higher-depth cases. The 12-prime family regression returned:
\[
\min |R_p|/\sqrt p=0.7608695652\ldots,\qquad
\max M_p/p=4.1711131555\ldots,
\]
with 27–47 selected records and 108–188 globally distinct roots over the tested primes. All exact root, p-unit, fixed-slope, second-digit, and score-support assertions passed. This is a reproducible finite regression of the construction; the asymptotic lower bound remains the separate Dirichlet + degree-16 greedy argument above.


## 16. Fixed-direction affine-line rigidity: every basepoint is the same line

The infinite family above suggests a useful exact classification. It also explains why trying to create cycles by varying the basepoint while keeping the same affine direction does not work.

Fix the direction
\[
v=(1,9,10,12),\qquad F_\mu(X)=X_1^3-X_2^3-X_3^3+X_4^3
+\mu(X_1-X_2-X_3+X_4).
\]
Write a basepoint \(A=(A_1,U,V,A_4)\), and put
\[
D=(A_1-U)-4(V-A_4).
\]
The two nonconstant coefficients in \(F_\mu(A+rv)\) vanish exactly when
\[
A_1-81U-100V+144A_4=0,\qquad
A_1^2-9U^2-10V^2+12A_4^2=2\mu.
\]
Solving the linear equation and the definition of \(D\), then setting
\[
W=-120U+108V,
\]
gives the exact normal form
\[
\boxed{
A_1=\frac{972D+105U+11W}{945},\quad
V=\frac{W+120U}{108},\quad
A_4=\frac{-9D+1680U+8W}{1260}.
}
\]
Substitution into the quadratic equation and the constant level gives
\[
\boxed{
\mu=\frac{4446D^2+96DW-W^2}{8400},
\qquad
F_\mu(A)=\frac{D(47D+W)(2717D+31W)}{78400}.
} \tag{23}
\]
Crucially, both expressions are independent of \(U\). For fixed \((D,W)\), changing \(U\) through its integrality progression changes \(A\) only by multiples of
\[
(1,9,10,12)=v.
\]
Indeed \(U\mapsto U+9\) changes \(A\mapsto A+v\). Thus all such basepoints generate the *same physical affine line* \(A+\mathbb Z v\), not a family of distinct parallel lines.

Now impose a fixed first switch \(\alpha=4\) with exact lift \(u=4\). Then
\[
D=j-4J=pu=4p.
\]
At fixed \(t=F_\mu(A)\), (23) is a quadratic equation in \(W\), so it has at most two rational/integer solutions. Hence there are at most two physical affine lines in this fixed-\((p,t,\alpha,u)\) line-lift locus. The same conclusion holds for any fixed \(D=pu\): at most two lines.

This is stronger than the example-specific factorization in §13. It proves that a fixed-direction affine construction cannot create an unbounded number of distinct lines at one exact \((p,t,u)\); varying the apparent basepoint along the free parameter only reparametrizes the same line. It does **not** bound the number of possible \(u\)'s when \(\alpha\) has large projective height, nor does it cover genuinely varying directions or non-affine curves. Those are the correct successors for B01/B03/B08.

For a bounded integer representative \(|\alpha|\le H\) and \(M\asymp p\), the crude size estimate
\[
|u|=\left|\frac{j-\alpha J}{p}\right|\ll 1+H
\]
leaves only \(O(H)\) possible exact \(D\)'s; combining with the at-most-two-\(W\) result gives \(O(H)\) affine lines. Thus the fixed-low-height affine branch is completely rigid at critical height. High projective height remains open and must retain the actual endpoint windows and carry, as in B01.


### Executed fixed-direction normal-form regression

After adding §16, the full script was downloaded again from the current branch and rerun. It exited successfully, including 132 exact \((p,k)\) normal-form substitutions across the 12 progression primes and \(k=-5,\ldots,5\). The earlier regression totals were unchanged: 239 Taylor/crossing cases; 1,000 three-chart lift cases (904 depth one, 96 higher depth); 47,556 discriminant checks; 39,580 singular-locus checks; 1,570,696 split-conic checks; six fixed-fibre exhaustive audits; and the 12-prime positive-root family. These computations audit the displayed identities and code paths; the fixed-direction classification itself is the explicit algebraic normal form (23).


## 17. The depth-one family also sits in one Jacobi phase class with distinct integer \(\Omega\)

For the family in §14, use the cofactor determinant
\[
\Omega_r=j\,q_p(z,w)-J\,q_p(x,y).
\]
The exact symbolic expansion in the unshifted depressed coordinates (translation does not change chord gaps or chord cofactors) is
\[
\boxed{
\begin{aligned}
8575\,\Omega_r={}&292578p^3-190820p^2r-81452862p^2\\
&+13662425pr^2+6548803800pr+784223466777p\\
&-23409750r^3-17641069425r^2\\
&-4415532388470r-367121817947205.
\end{aligned}}
\tag{24}
\]
The first switch is \(\alpha=4\), so the exact Jacobi identity (5) gives
\[
\boxed{\Omega_r/g_r\equiv 4-4^{-1}=15/4\pmod p.}
\]
Thus this is a positive-root, depth-one, fixed-\(\lambda\) family, not just a fixed-\(\alpha\) example.

For \(1\le r\le\sqrt p\), differentiate the numerator in (24). Its leading term is \(-190820p^2\); all positive terms are \(O(p^{3/2}+p)\), while the remaining \(r\)-terms are nonpositive. Hence the derivative is strictly negative for all sufficiently large \(p\). Therefore distinct selected parameters give distinct **integer** \(\Omega_r\). The row color \(g_r=j q_p(x,y)\pmod p\) is a nonconstant cubic with leading coefficient \(-728\), so its support on \(R_p\) is at least \(|R_p|/3\).

This extends the integrator's A08 fixed-\(\lambda\) linear boundary into the transverse \(p\parallel t\) branch and positive physical roots. It still produces a matching, not cycles, and therefore does not attack the superlinear A05 cell. The new value is that the depth-one matching boundary survives simultaneously with:
- fixed \((p,t)\), fixed \(\alpha=4\), fixed \(\lambda=\Omega/g=15/4\);
- nonzero second digit \(t/p\bmod p\);
- \(p\)-unit physical roots, gaps and cofactors;
- \(\gg n\) records and distinct integer cofactor determinants.


### Executed Jacobi-phase regression

The updated branch script was downloaded at the exact code SHA and rerun after adding (24). It exited successfully for all 12 progression primes: the integer \(\Omega_r\) polynomial identity, \(\Omega_r/g_r\equiv15/4\pmod p\), nonzero \(\Omega_r\), and pairwise distinct integer \(\Omega_r\) all passed on the selected root-disjoint records. The complete prior suite also remained green, including the 132 fixed-direction normal-form substitutions. This confirms the concrete family against the integrator's cofactor/row-color bridge; it does not prove any cycle cancellation or superlinear upper bound.
