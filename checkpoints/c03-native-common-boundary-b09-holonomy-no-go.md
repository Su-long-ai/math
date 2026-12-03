# C03 checkpoint 107 — native common-boundary cross-ratio is not the B09 two-port holonomy, even on one exact score plane

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED exact physical role-switch no-go for the remaining typing alternative in C01 \`d90655ef\`. Scalar eighth remains OPEN. The successor is a direct native-ratio two-port upper, not a B09 phase substitution.

C01 \`d90655ef\` preserves the genuine native nonprincipal character through shared-center polarization and the physical C02 two-port role switch. One surviving monomial has phase
\[
\chi\!\left(\frac{W(q,r)}{W(q,u)}\right),
\]
where \(r,u\) are two distinct same-\(\tau\) neighbours of one center \(q\).

After common-boundary squaring, the phase on two centers \(q,q'\) and two outer records \(r,u\) is the native cross-ratio
\[
\boxed{
\mathcal N
=
\frac{
W(q,r)W(q',u)
}{
W(q,u)W(q',r)
}.
}
\tag{1}
\]

The last unresolved shortcut was whether, on the **actual common-boundary role-switched four-word**, \(\mathcal N\) becomes the product of the two physical B09 quotient-phase relative holonomies, perhaps after one of the four port orientation choices.

It does not.

There is a clean integer fixture with

- one good prime
  \[
  p=59\equiv11\pmod{12};
  \]
- one common exact nonzero level
  \[
  t=-16520=-280p;
  \]
- one common native A01 score plane
  \[
  C=21\pmod p;
  \]
- four conditional records \(q,q',r,u\);
- all \(16\) physical roots pairwise distinct;
- all \(16\) root residues modulo \(p\) pairwise distinct;
- all four original first-prime rows nonzero and distinct;
- every crossed B09 phase used below nonzero.

On this fixture
\[
\boxed{\mathcal N=7\pmod{59}.}
\tag{2}
\]

For the left port, the physical relative quotient holonomy is
\[
R_1
=
\frac{\theta_1(q,r)}{\theta_1(q',r)}
=
15.
\tag{3}
\]

For the right port,
\[
R_2
=
\frac{\theta_2(q,u)}{\theta_2(q',u)}
=
7.
\tag{4}
\]

The four possible signed products are
\[
R_1R_2=46,\qquad
R_1R_2^{-1}=19,\qquad
R_1^{-1}R_2=28,\qquad
R_1^{-1}R_2^{-1}=9.
\tag{5}
\]

None equals
\[
\mathcal N=7.
\]

Equivalently the residual ratios
\[
\mathcal N
\left(R_1^{\varepsilon_1}R_2^{\varepsilon_2}\right)^{-1}
\]
for
\[
(\varepsilon_1,\varepsilon_2)\in\{\pm1\}^2
\]
are
\[
\boxed{
4,\ 19,\ 15,\ 27
}
\tag{6}
\]
and are all nontrivial.

Thus:

\[
\boxed{
\text{native common-boundary character}
\neq
\text{actual B09 two-port quotient holonomy}
}
\tag{7}
\]
even after:

- fixing the same native \(\tau\)-plane;
- fixing one common exact physical level;
- using a root-private physical four-record word;
- taking the full center-pair cross-ratio which cancels every ordinary source/target vertex gauge;
- allowing all four port orientation sign choices.

This rules out the first successor in C01 \`d90655ef\`.

The only legal continuation is its second successor:

> prove a weighted upper **directly for the native-ratio common-boundary family**, without replacing the native phase by B09 quotient holonomy.

---

## 1. Exact physical fixture

Use
\[
P(X)=X^3+X
\]
and
\[
p=59.
\]

Write a conditional record as
\[
(C,g,(x,y),(x',y')),
\]
where
\[
P(x)-P(y)\equiv P(x')-P(y')\equiv g\pmod p
\]
and the exact integer level is
\[
P(x)-P(y)-P(x')+P(y')=t.
\]

Take
\[
\boxed{
q=(21,16,(10,55),(3,53)),
}
\tag{8}
\]
\[
\boxed{
q'=(21,34,(52,56),(29,35)),
}
\tag{9}
\]
\[
\boxed{
r=(21,20,(18,8),(28,5)),
}
\tag{10}
\]
\[
\boxed{
u=(21,38,(60,36),(58,21)).
}
\tag{11}
\]

Direct integer evaluation gives
\[
t(q)=t(q')=t(r)=t(u)=-16520.
\tag{12}
\]

Also
\[
59\mid16520,
\qquad
16520/59=280.
\]

The A01 native score coordinate
\[
C_s=P(x)+P(y')\pmod p
\]
equals
\[
\boxed{21}
\tag{13}
\]
for all four records.

Therefore this is exactly the same-\(\tau\) geometry appearing after the C01 polarization: any two records in the fixture have the same native score plane.

The four row residues are
\[
16,\ 34,\ 20,\ 38,
\tag{14}
\]
all nonzero and pairwise distinct.

The physical root set is
\[
\{10,55,3,53,\,
52,56,29,35,\,
18,8,28,5,\,
60,36,58,21\}.
\tag{15}
\]

These are \(16\) distinct integers. Their residues modulo \(59\) are also \(16\) distinct values, because the only root above \(59\) is \(60\equiv1\), while \(1\) does not otherwise occur.

Thus the fixture lies on an injective first-prime root core.

---

## 2. Genuine native A01 three-code

For one record
\[
s=((x,y),(x',y')),
\]
the A01 code is
\[
C_s=P(x)+P(y'),
\]
\[
A_s=3x^2+3(y')^2,
\qquad
B_s=3y^2+3(x')^2
\pmod p.
\]

For the fixture:
\[
\boxed{
(A_q,B_q)=(54,16),
}
\tag{16}
\]
\[
\boxed{
(A_{q'},B_{q'})=(46,13),
}
\tag{17}
\]
\[
\boxed{
(A_r,B_r)=(44,7),
}
\tag{18}
\]
\[
\boxed{
(A_u,B_u)=(28,56).
}
\tag{19}
\]

Use the signless version
\[
W(a,b)=(A_b-A_a)(B_b-B_a).
\]
The global minus sign in the usual
\[
W_\square=-\Delta A\Delta B
\]
cancels in every ratio below.

The four native edge labels are
\[
\boxed{
W(q,r)=31,\quad
W(q,u)=22,\quad
W(q',r)=12,\quad
W(q',u)=52.
}
\tag{20}
\]

Hence
\[
\mathcal N
=
31\cdot52\cdot22^{-1}\cdot12^{-1}
\equiv
\boxed7
\pmod{59}.
\tag{21}
\]

---

## 3. Physical fixed-role two-port convention

Use the legitimate fixed role color in which:

- the left center port of
  \[
  q=((x,y_1),(x_2,y_2))
  \]
  is the source chord
  \[
  c_1(q)=(x,y_1);
  \]
- the right center port is
  \[
  c_2(q)=(x,y_2);
  \]
- the selected outer chord of a neighbour
  \[
  r=((a,v),(a_2,v_2))
  \]
  is
  \[
  d(r)=(a,v).
  \]

The same role color is used for \(q'\).

Because the same outer record \(r\) is used on the left for both centers, its selected target boundary root is common. Likewise \(u\) supplies the common right boundary. Thus this is a literal common-boundary four-word in one fixed finite role class.

All 16 roots are distinct, so there is no hidden root conflict.

---

## 4. Actual B09 quotient phase

For a source chord
\[
c=(x,y)
\]
and target chord
\[
d=(z,w),
\]
put
\[
g=P(x)-P(y),
\qquad
h=P(z)-P(w),
\qquad
\delta=g-h,
\]
\[
\alpha=\frac{x-y}{z-w}.
\]

The first B09 phase is
\[
\lambda
=
\alpha\left(1-\frac{\delta}{g}\right)-\alpha^{-1}.
\tag{22}
\]

For the switched phase put
\[
\rho=P(z)-P(x),
\qquad
\beta=\frac{z-x}{w-y},
\]
\[
\mu
=
\beta\left(1+\frac{\delta}{\rho}\right)-\beta^{-1}.
\tag{23}
\]

The physical quotient phase is
\[
\boxed{
\theta(c,d)=\lambda/\mu.
}
\tag{24}
\]

All denominators and both phases are nonzero in the four transitions below.

For the left port:
\[
\theta_1(q,r)
=
\theta((10,55),(18,8))
=
18,
\tag{25}
\]
\[
\theta_1(q',r)
=
\theta((52,56),(18,8))
=
13.
\tag{26}
\]

Therefore
\[
R_1
=
18\cdot13^{-1}
=
\boxed{15}.
\tag{27}
\]

For the right port:
\[
c_2(q)=(10,53),
\qquad
c_2(q')=(52,35),
\]
and
\[
d(u)=(60,36).
\]

One gets
\[
\theta_2(q,u)=13,
\tag{28}
\]
\[
\theta_2(q',u)=44.
\tag{29}
\]

Thus
\[
R_2
=
13\cdot44^{-1}
=
\boxed7.
\tag{30}
\]

---

## 5. Exhaust the orientation menu

C02's finite role/orientation refinement can invert either port's multiplicative quotient phase.

Therefore every possible two-port relative holonomy built from these two actual quotient phases has the form
\[
\mathcal H_{\varepsilon_1,\varepsilon_2}
=
R_1^{\varepsilon_1}
R_2^{\varepsilon_2},
\qquad
\varepsilon_i\in\{\pm1\}.
\tag{31}
\]

The exact values are
\[
\begin{array}{c|c|c}
(\varepsilon_1,\varepsilon_2)
&
\mathcal H_{\varepsilon_1,\varepsilon_2}
&
\mathcal N/\mathcal H_{\varepsilon_1,\varepsilon_2}
\\ \hline
(+,+)&46&4\\
(+,-)&19&19\\
(-,+)&28&15\\
(-,-)&9&27.
\end{array}
\tag{32}
\]

None of the residuals equals \(1\).

Therefore no orientation convention makes the native cross-ratio equal the physical B09 two-port quotient holonomy.

---

## 6. Why this is stronger than the earlier gauge no-go

Earlier C01 no-go checkpoints prove that for one native edge or for a generic \(2\times2\) record grid,
\[
W_\square
\]
is not a source-times-target gauge of:

- the two first B09 phases;
- any signed product of the two opposite actual quotient phases.

Those tests did **not** settle the exact successor of \`d90655ef\`, because ordinary vertex gauges can cancel only after forming the common-center ratio and then the common-boundary four-word.

Checkpoint 107 tests precisely that later object.

The fixture additionally imposes:

- equal native score coordinate \(C\) on all four records;
- one common exact integer level \(t\);
- full root privacy and first-prime residue injectivity.

So the failure is not caused by the old score-plane mismatch or a nonphysical code tuple.

---

## 7. Exact operator consequence

The character preserved by C01 polarization is
\[
\chi\!\left(
\frac{W(q,r)}{W(q,u)}
\right).
\]

After squaring over a second center \(q'\), the native signed word is
\[
\boxed{
\chi(\mathcal N)
=
\chi\!\left(
\frac{
W(q,r)W(q',u)
}{
W(q,u)W(q',r)
}
\right).
}
\tag{33}
\]

The C02/C01 B09 common-boundary upper instead controls words whose multiplicative label is
\[
\chi\!\left(
R_1^{\varepsilon_1}R_2^{\varepsilon_2}
\right).
\]

Equation (32) proves that these are genuinely different kernels on the physical support.

Hence one may not combine

- the character-preserving lower of \`d90655ef\`; and
- the B09 quotient-holonomy HBL upper of \`3f92361a\`

by claiming the same character argument after role switching.

This also means the conditional exponent gain obtained by multiplying those two theorems is **not yet legal**.

---

## 8. The recoupling residual survives the closed word

Define the single-edge residual, for the chosen port role,
\[
\mathcal R(q,r)
=
\frac{W(q,r)}{\theta(q,r)}.
\]

Then the closed-word residual is the multiplicative cross-ratio
\[
\frac{
\mathcal R_1(q,r)\mathcal R_2(q',u)
}{
\mathcal R_2(q,u)\mathcal R_1(q',r)
}.
\tag{34}
\]

Checkpoint 107 shows that this residual need not equal \(1\), even on one exact \(C,t\) cell.

Therefore the edge-attached recoupling scalar is not merely an open-path nuisance: it survives the physical closed word.

This is the precise reason the B09 holonomy upper cannot be substituted for the native signed word.

---

## 9. Legal successors

The route now has only two honest continuations.

### A. Direct native-ratio common-boundary completion

Work with the actual label
\[
\boxed{
\mathcal N(q,q';r,u)
=
\frac{
W(q,r)W(q',u)
}{
W(q,u)W(q',r)
}.
}
\]

Prove a bounded/subpower completion theorem, weighted HBL theorem, or center-pair convolution strictness directly for \(\mathcal N\), keeping the role-switched boundary geometry only as support.

This is the cleanest successor because it keeps exactly the character already present in the scalar lower.

### B. Keep the residual as a genuine paired coordinate

Retain simultaneously

- the physical B09 quotient holonomy;
- the closed-word recoupling residual (34).

Then prove that the joint physical label has bounded/subpower fibres or a strict weighted moment.

This uses only one character if the product is kept as one native argument; it must not be turned into two independent Mellin averages.

---

## 10. Verdict

**REFUTED:** on the true common-boundary same-\(C\), same-\(t\) word, native character holonomy equals any signed product of the two actual B09 quotient-phase relative holonomies.

**PROVED:** the recoupling residual survives the closed word on a fully physical root-private fixture.

**CONSEQUENCE:** C01 \`d90655ef\` and the current B09 holonomy HBL upper cannot be directly identified.

**NEXT:** direct native-ratio center-pair convolution / completion theorem.
