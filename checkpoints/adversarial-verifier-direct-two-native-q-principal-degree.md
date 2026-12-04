# Adversarial verifier v3 — direct two-native q-principal degree bound on the original eight-root score rectangle

**Status:** proved a direct same-\(q\) principal sparsity theorem on the original two-native eight-root source. This bypasses the missing fixed-\(q\) twelve-root hollow-C4 completion theorem on the **q-principal** branch.

The key point is that the two-native positive source already is an exact score rectangle:

\[
E=(a,b),
\qquad
F=(a',b'),
\]

with one exact nonzero vertical increment \(t\) and transverse increment \(h\).

At the second native prime \(q\),

\[
q\mid h,\qquad q\nmid t.
\]

Hence the candidate transition \(F\) has the same source and target chord-score residues as \(E\).

Literal B09 principality on the same eight roots is then a fixed-score ratio equation. The existing fixed-score B09 fibre theorem gives the missing \(O(n)\) one-reference degree.

---

## 1. Two-native source is already the required B09 score rectangle

Use the notation of
\`support-two-native-root-scale-primes-on-transverse-score-shifts.md\`.

The genuine positive octuple consists of four original binary-score states

\[
U_0,U_1,V_0,V_1
\]

with exact integer scores

\[
z_0,z_1,w_0,w_1
\]

satisfying

\[
t=z_0-z_1=w_0-w_1\ne0,
\]

\[
h=z_0-w_0=z_1-w_1\ne0.
\]

Choose the B09 orientation

\[
a=U_1,\qquad b=U_0,
\]

\[
a'=V_1,\qquad b'=V_0.
\]

Then

\[
d(b)-d(a)=t,
\qquad
d(b')-d(a')=t,
\]

while

\[
d(a')-d(a)=-h,
\qquad
d(b')-d(b)=-h.
\]

Thus it is literally the ambient fixed-increment B09 rectangle.

The second native mark gives

\[
\boxed{
d(a')\equiv d(a)\pmod q,
\qquad
d(b')\equiv d(b)\pmod q.
}
\tag{1}
\]

The existing two-native trim also gives:

- all eight physical roots distinct;
- global q-root and q-score injectivity on the selected physical support;
- \(q\nmid t\), so the two score rows in (1) are distinct.

No hollow-C4 completion is used.

---

## 2. Rewrite q-principality as a fixed-score B09 ratio fibre

Write the gauge-free literal B09 kernel as

\[
\varphi(c,d).
\]

On the clean nonzero chart the rectangle holonomy is

\[
H(E,F)
=
\frac{
\varphi(a,b)\varphi(a',b')
}{
\varphi(a,a')\varphi(b,b')
}.
\]

The q-principal condition is

\[
H(E,F)=1
\quad\text{in }\mathbf F_q.
\]

Rearrange:

\[
\boxed{
\frac{\varphi(a',b')}{\varphi(b,b')}
=
\frac{\varphi(a,a')}{\varphi(a,b)}
=:u_E(a').
}
\tag{2}
\]

For a fixed candidate source chord \(a'\), the right side is one fixed scalar.

Define

\[
U_{a',b}(d)
=
\frac{\varphi(a',d)}{\varphi(b,d)}.
\]

Then the candidate target chord \(b'\) must satisfy

\[
\boxed{
d(b')=d(b)\pmod q,
\qquad
U_{a',b}(b')=u_E(a').
}
\tag{3}
\]

This is exactly the fixed-score ratio problem already isolated in the long-necklace B09 inverse.

---

## 3. One source-score row has only \(O(n)\) physical candidate chords

Because the q-support is globally score/root injective, a prescribed nonzero chord-score residue

\[
P(x)-P(y)\equiv S\pmod q
\]

has at most \(O(n)\) retained physical chords.

Indeed choose \(x\in A_q\). Then the score residue of \(y\) is fixed; global score injectivity gives boundedly many \(y\), in the one-sign role convention one.

Therefore (1) gives

\[
\boxed{
\#\{a':d(a')\equiv d(a)\pmod q\}
\ll n.
}
\tag{4}
\]

This is the only \(n\)-factor in the degree theorem.

---

## 4. The target reference score is not an exceptional positive-dimensional ratio fibre

The general fixed-score B09 theorem proves that for two distinct clean references \(c_1,c_2\),

\[
d(d)=S,\qquad
\frac{\varphi(c_1,d)}{\varphi(c_2,d)}=u
\]

has boundedly many residue solutions outside a bounded set of exceptional score values.

Here we need the particular score

\[
S=d(b),
\]

where \(c_2=b\) itself is one of the references.

On every regular nonzero score row this score is automatically nonexceptional on the standard clean lane.

To see this directly, use center-gap coordinates

\[
b=(j,s),
\qquad
d=(k,\tau).
\]

The score curve is

\[
D_{\rm ch}(k,\tau)
=
\frac{k}{4}
(k^2+4\kappa+12\tau^2)
=
D_{\rm ch}(j,s).
\tag{5}
\]

At the reference point \((k,\tau)=(j,s)\), the exact formula

\[
\varphi_{j,s}(k,\tau)
=
\frac{A B C}{8D}
\]

has

\[
A=B=D=0.
\]

On a regular score branch with

\[
j\ne0,\qquad s\ne0,
\]

and away from the bounded derivative-ramification condition

\[
3j^2+4\kappa+12s^2=0,
\tag{6}
\]

a local score parameter gives

\[
A=O(\epsilon),\qquad
B=O(\epsilon),\qquad
D=\Theta(\epsilon).
\]

Hence

\[
\boxed{
\varphi(b,d)=O(\epsilon)
}
\tag{7}
\]

along the score curve as \(d\to b\).

For a clean candidate source \(a'\), the standard zero-phase deletion gives

\[
\varphi(a',b)\ne0.
\]

Therefore

\[
U_{a',b}(d)
=
\frac{\varphi(a',d)}{\varphi(b,d)}
\]

has a pole at the point \(d=b\) on the normalization of the target score curve.

Consequently

\[
\boxed{
U_{a',b}\big|_{d(d)=d(b)}
\text{ is nonconstant.}
}
\tag{8}
\]

Its degree is bounded solely in terms of the fixed cubic.

Bézout on the regular score curve now gives

\[
\boxed{
d(b')=d(b),\quad
U_{a',b}(b')=u
\Longrightarrow
O_P(1)
\text{ residue chords }b'.
}
\tag{9}
\]

The bounded derivative-ramification score rows from (6), singular score curves, zero-phase and B09 denominator charts are exactly the bounded score/phase exceptional lanes already separated in the two-native/B09 ledger. They remain fifth-scale after prime attachment and are not silently included in (9).

---

## 5. Global q-root injectivity converts residue fibres to physical fibres

On the frozen \(B_q\) support, individual root residues lift with bounded multiplicity.

Therefore each residue chord in (9) has bounded retained physical multiplicity.

Combining (4) and (9),

\[
\boxed{
\deg_{q,\rm prin}(E)
:=
\#\left\{
F:
\begin{array}{l}
d(a')\equiv d(a),\\
d(b')\equiv d(b),\\
H(E,F)\equiv1\pmod q
\end{array}
\right\}
\le
M^{o(1)}n.
}
\tag{10}
\]

This is a **one-reference** degree theorem.

It is stronger, on the two-native same-score rectangle, than the generic two-reference KST codegree formulation.

---

## 6. Weighted form

Let one fixed q-marked transition family carry nonnegative physical vertex weights

\[
w_E\ge0,
\qquad
w_E\le\beta,
\qquad
B=\sum_Ew_E.
\]

For the q-principal same-score graph, (10) gives the Schur/edge-mass bound

\[
\boxed{
\sum_{\substack{E,F\\H(E,F)=1}}
w_Ew_F
\le
M^{o(1)}\,n\,\beta B.
}
\tag{11}
\]

No character is introduced.

Thus on any dyadic/comparable-weight block with effective support

\[
R=B/\beta,
\]

the q-principal pair fraction is at most

\[
\boxed{
M^{o(1)}\frac nR.
}
\tag{12}
\]

In particular, every super-\(n\) effective q-marked book has a fixed-power principal deficit once \(R\ge n^{1+\eta}\).

---

## 7. Comparison with the two-native Cauchy source

For one fixed q-marked score family of \(R\) comparable-weight transition states, the raw same-q score-row Cauchy source has natural pair scale

\[
\gtrsim \frac{R^2}{q}
\asymp
\frac{R^2}{n}.
\]

The principal upper (11) has scale

\[
\ll nR
\]

in unit weights.

Hence their ratio is

\[
\boxed{
\frac{\text{principal upper}}
     {\text{q-marked pair lower}}
\ll
M^{o(1)}\frac{n^2}{R}.
}
\tag{13}
\]

So:

- if \(R\gg n^2\), the q-principal branch is power-negligible;
- at \(R\asymp n^2\), the theorem is exactly critical;
- below \(n^2\), further positive/spectral structure is still needed.

The theorem is therefore a real direct source saving, not by itself a universal closure.

---

## 8. Why this bypasses the missing fixed-q completed-C4 theorem

The previous incidence route attempted:

\[
\text{two-native octuple}
\to
\text{fixed-q shared-translate clique}
\to
\text{lawful hollow C4}
\to
\text{q-principal B09 equation}.
\]

The repository is missing the durable proof of the middle fixed-q completion step.

For the principal branch, that detour is unnecessary.

The original two-native octuple already has:

- the same eight physical roots;
- the exact fixed vertical increment;
- the transverse q-mark;
- literal B09 holonomy.

Equation (10) acts there directly.

Thus:

\[
\boxed{
\text{q-principal principal-graph sparsity}
\text{ no longer depends on the missing 12-root completion theorem.}
}
\]

The missing theorem may still be useful for the short private-C4 / switched-connector route, but it is not needed for this direct two-native principal payment.

---

## 9. Nonprincipal branch remains genuinely signed

If

\[
H(E,F)\ne1\pmod q,
\]

one only knows that the physical q-character observable is nonprincipal **pointwise**.

A positive count of nonprincipal values does not force one coherent nontrivial multiplicative character: the uniform product-torus countermodel from the verifier branch shows exactly this failure.

Therefore the direct two-native split is now:

\[
\boxed{
\begin{array}{ll}
\text{q-principal:}&
\text{one-reference }O(n)\text{ degree / Schur paid above};\\[1mm]
\text{q-nonprincipal:}&
\text{still requires a coherent signed lower or another joint mode.}
\end{array}
}
\]

Do not turn “\(H\ne1\)” into a character saving without Parseval/energy input.

---

## 10. Finite regression

The companion experiment exhausts the pure-cube fixed-increment model.

For \(D=1\), after keeping four-distinct clean transitions:

- \(p=11\): \(608\) clean transitions; maximum same-score q-principal degree \(=9\);
- \(p=13\): \(792\) clean transitions; maximum degree \(=5\);
- \(p=17\): the maximum target-\(b'\) fibre for one fixed candidate source \(a'\) is \(5\).

These values are consistent with the bounded-fibre theorem and far below the coarse \(O(p^2)\) transition population.

The regression is a finite check, not the proof of (10).

---

## 11. Verifier verdict

**PROVED**

On the clean globally q-root/score-injective two-native source,

\[
\boxed{
\deg_{q,\rm prin}(E)\le M^{o(1)}n.
}
\]

**NEW ROUTING**

Use the literal B09 principal/nonprincipal split directly on the original eight-root transverse-q rectangle before any hollow-C4 completion.

**REMAINING**

The q-nonprincipal positive-to-signed transfer and the critical \(R\asymp n^2\) principal scale.

The unrestricted scalar eighth remains OPEN.
