# C02 checkpoint — the universal voltage/phase curve is weighted two-port Sidon

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED same-frequency additive/one-character two-port inequality. Scalar eighth remains OPEN at global coefficient placement across the original row tensor.

C08 checkpoint 21 leaves the same-frequency obstruction
\[
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|X_{\xi,\chi}\|_{S_4}^4
\|Y_{\xi,\chi}\|_{S_4}^4.
\]
C02 checkpoint 36 gives a legal double Plancherel theorem on one physical
gap-ratio kernel, but applying it separately to the two ports would introduce
two independent spectral copies which do not exist.

This checkpoint proves the correct **diagonal-frequency** theorem directly.

On the cleaned \(p\)-unit chart put
\[
c=\frac1{\alpha-1},
\qquad
\Lambda(c)
=
\alpha-\alpha^{-1}
=
\frac{2c+1}{c(c+1)}.
\tag{1}
\]
The genuine row-difference voltage coordinate is a nonzero scalar multiple
of \(c\).  Two physical ports use the **same** additive frequency \(\xi\)
and the **same** multiplicative character \(\chi\).

For arbitrary nonzero
\[
u,v\in\mathbf F_p^\times
\]
and arbitrary traversal signs
\[
\varepsilon_1,\varepsilon_2\in\{\pm1\},
\]
define
\[
\boxed{
\Phi(c,d)
=
\left(
uc+vd,\,
\Lambda(c)^{\varepsilon_1}
\Lambda(d)^{\varepsilon_2}
\right).
}
\tag{2}
\]

On the live domain
\[
c,d\notin\{0,-1,-1/2\},
\tag{3}
\]
the following weighted Sidon inequality holds for all complex
\(f,g\):
\[
\boxed{
\sum_{S\in\mathbf F_p}
\sum_{P\in\mathbf F_p^\times}
\left|
\sum_{\Phi(c,d)=(S,P)}
f(c)g(d)
\right|^2
\le
5\|f\|_2^2\|g\|_2^2.
}
\tag{4}
\]

Equivalently,
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\left|
\sum_{c,d}
f(c)g(d)\,
e_p\!\bigl(\xi(uc+vd)\bigr)\,
\chi\!\left(
\Lambda(c)^{\varepsilon_1}
\Lambda(d)^{\varepsilon_2}
\right)
\right|^2
\le
5\|f\|_2^2\|g\|_2^2.
}
\tag{5}
\]

This is exactly a same-\((\xi,\chi)\) two-port theorem; no second character
or second voltage frequency is introduced.

---

## 1. Same character orientation: every fibre has size at most four

First take
\[
\varepsilon_1=\varepsilon_2=1.
\]
The case \((-1,-1)\) is identical after replacing \(P\) by \(P^{-1}\).

Fix a target
\[
(S,P)\in\mathbf F_p\times\mathbf F_p^\times.
\]
The additive equation gives
\[
d=\frac{S-uc}{v}.
\tag{6}
\]

The multiplicative equation is
\[
\Lambda(c)\Lambda(d)=P.
\tag{7}
\]
Clear the two denominators and multiply by \(v^2\).  The resulting polynomial
in \(c\) is
\[
\begin{aligned}
F_{S,P}(c)
={}&
-Pu^2c^4
+
\bigl(2PSu-Pu^2+Puv\bigr)c^3
\\
&+
\bigl(
-PS^2+2PSu-PSv+Puv-4uv
\bigr)c^2
\\
&+
\bigl(
-PS^2-PSv+4Sv-2uv+2v^2
\bigr)c
\\
&+
2Sv+v^2.
\end{aligned}
\tag{8}
\]

Its leading coefficient is
\[
\boxed{-Pu^2\ne0.}
\tag{9}
\]
Hence there are at most four \(c\)'s, and \(d\) is then unique.

Therefore every same-orientation fibre of \(\Phi\) has size at most four.

For one fibre, Cauchy gives
\[
\left|
\sum_{\Phi(c,d)=(S,P)}f(c)g(d)
\right|^2
\le
4
\sum_{\Phi(c,d)=(S,P)}
|f(c)|^2|g(d)|^2.
\]
Summing the fibres proves (4) with constant \(4\) in this case.

---

## 2. Opposite character orientation: only two affine resonances exist

Now take
\[
(\varepsilon_1,\varepsilon_2)=(1,-1).
\]
The other opposite orientation follows by inversion.

The multiplicative equation becomes
\[
\Lambda(d)=P^{-1}\Lambda(c).
\tag{10}
\]
Again put
\[
d=A+Bc,
\qquad
A=S/v,\quad B=-u/v\ne0.
\tag{11}
\]

For a fixed target, the cleared equation
\[
\Lambda(A+Bc)=K\Lambda(c)
\tag{12}
\]
has degree at most three.

It can vanish identically only when the affine map is one of the two exact
symmetries of \(\Lambda\):
\[
\boxed{
d=c,\quad K=1,
}
\tag{13}
\]
or
\[
\boxed{
d=-c-1,\quad K=-1.
}
\tag{14}
\]

Indeed, writing a general affine map \(d=A+Bc\), comparison of the four
coefficients in
\[
\Lambda(A+Bc)-K\Lambda(c)
\]
gives, for \(B,K\ne0\), exactly
\[
(A,B,K)=(0,1,1)
\]
or
\[
(A,B,K)=(-1,-1,-1).
\tag{15}
\]

Thus every nonexceptional opposite-orientation target fibre has size at most
three.

The two exceptional fibres occur only when the additive target is compatible
with (13) or (14):

### Diagonal resonance
\[
d=c
\]
requires
\[
u=-v,\qquad S=0.
\tag{16}
\]
The surviving pair relation is the matching
\[
d=c.
\]

### Reflected resonance
\[
d=-c-1
\]
requires
\[
u=v,\qquad S=-v.
\tag{17}
\]
The surviving pair relation is the matching
\[
d=-c-1.
\]

Although these two fibres have linear cardinality, their **weighted** cost is
still diagonal:
\[
\left|\sum_cf(c)g(c)\right|^2
\le
\|f\|_2^2\|g\|_2^2,
\tag{18}
\]
and
\[
\left|\sum_cf(c)g(-c-1)\right|^2
\le
\|f\|_2^2\|g\|_2^2.
\tag{19}
\]

The nonexceptional fibres contribute at most
\[
3\|f\|_2^2\|g\|_2^2.
\]
Adding (18)--(19) proves (4) with the uniform constant \(5\).

So the affine resonances are harmless for arbitrary complex weights; they do
not need a physical deletion.

---

## 3. Fourier form

Define
\[
\mathcal B_{\xi,\chi}
=
\sum_{c,d}
f(c)g(d)
e_p\!\bigl(\xi(uc+vd)\bigr)
\chi\!\left(
\Lambda(c)^{\varepsilon_1}
\Lambda(d)^{\varepsilon_2}
\right).
\tag{20}
\]

Expand
\[
|\mathcal B_{\xi,\chi}|^2
\]
and average over the one additive frequency and the one physical character.

Additive orthogonality imposes equality of the first coordinate in (2);
multiplicative orthogonality imposes equality of the second.

Therefore
\[
\frac1{p(p-1)}
\sum_{\xi,\chi}
|\mathcal B_{\xi,\chi}|^2
=
\sum_{S,P}
\left|
\sum_{\Phi(c,d)=(S,P)}f(c)g(d)
\right|^2.
\tag{21}
\]
Equation (5) follows from (4).

---

## 4. One shared physical voltage projector

In the actual fixed-voltage branch there is **one** additive projector
\[
1_{\{H=H_0\}}
=
\frac1p
\sum_\xi e_p(\xi(H-H_0)).
\tag{22}
\]

The two port phases factor inside the same \(\xi\), but (22) supplies only
one amplitude \(p^{-1}\).

Accordingly define the physically normalized same-frequency two-port
amplitude
\[
\widetilde{\mathcal B}_{\xi,\chi}
=
\frac1p\mathcal B_{\xi,\chi}.
\tag{23}
\]

Then (5) gives
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
|\widetilde{\mathcal B}_{\xi,\chi}|^2
\le
\frac5{p^2}
\|f\|_2^2\|g\|_2^2.
}
\tag{24}
\]

No second \(p^{-1}\) has been inserted.

This is the normalization-safe source of a full first-prime gain in a
same-frequency two-port product.

---

## 5. Gap-correlation corollary

C02 checkpoint 36 writes one port coefficient after ratio grouping as a
multiplicative correlation
\[
C_{a,b}(\alpha)
=
\sum_s a_{\alpha s}\overline{b_s}.
\]
The change
\[
c=(\alpha-1)^{-1}
\]
is injective on the live chart.

For arbitrary finite supports of sizes \(S_a,S_b\), multiplicative Young
gives
\[
\|C_{a,b}\|_2^2
\le
\min(S_a,S_b)
\|a\|_2^2\|b\|_2^2.
\tag{25}
\]

Apply (24) to two physical ports with correlation profiles \(C_1,C_2\):
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\left|
\frac1p
B^{(1)}_{\xi,\chi}
B^{(2)}_{\xi,\chi}
\right|^2
\le
\frac5{p^2}
S_1S_2
\prod_{i=1}^2
\|a_i\|_2^2\|b_i\|_2^2,
}
\tag{26}
\]
where
\[
S_i
=
\min(
|\operatorname{supp}a_i|,
|\operatorname{supp}b_i|
).
\]

This is the exact same-frequency estimate which cannot be obtained by
applying checkpoint 36 twice independently.

---

## 6. Dyadic row consequence

For an original center row \(g\) with
\[
N_g\asymp G
\]
and outer rows \(h,k\) with
\[
N_h\asymp H,
\qquad
N_k\asymp K,
\]
the physical gap supports satisfy, up to the existing subpower record-lift
multiplicity,
\[
S_1\ll \min(G,H)M^{o(1)},
\qquad
S_2\ll \min(G,K)M^{o(1)}.
\tag{27}
\]

Hence the two-port same-frequency spectral factor is
\[
\boxed{
M^{o(1)}
\frac{
\min(G,H)\min(G,K)
}{p^2}.
}
\tag{28}
\]

On the symmetric outer dyadic block \(H=K\),
\[
\min(G,H)^2\le GH.
\]
In the live small-row box
\[
GH<n^{1+o(1)}
\]
and
\[
p=n^{2+o(1)},
\]
so
\[
\boxed{
\frac{\min(G,H)^2}{p^2}
\le
n^{-3+o(1)}.
}
\tag{29}
\]

This is stronger than the single \(p^{-1}=n^{-2+o(1)}\) gain isolated in
\`c02-dyadic-joint-collision-one-prime-gap.md\`.

---

## 7. Exact remaining placement question

Equations (24)--(29) are fully physical on one fixed row triple:
the row differences are the nonzero scalars \(u,v\), the character is the
one actual B09 character, and the additive frequency is the one genuine
voltage frequency.

What remains is not a same-frequency harmonic-analysis problem.

The final integration step is:

> express the dyadically restricted C08 two-port port maps
> \(X_{\xi,\chi},Y_{\xi,\chi}\) as an orthogonal/direct sum of the fixed
> original-row-triple gap-correlation blocks to which (26) applies, without
> copying one center record into power-many row-triple states.

The original row labels are already deterministic physical data on every
atom.  Therefore this is now a concrete tensor bookkeeping problem, not a
new number-theoretic estimate.

No scalar-eighth closure is claimed.
