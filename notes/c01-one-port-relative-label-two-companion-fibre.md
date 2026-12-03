# C01 checkpoint — one-port relative physical label has bounded two-companion fibre off the true diagonal

**Status: PROVED local theorem for the C08 one-port second-frequency problem.
Scalar eighth remains OPEN.**

The fixed-\(\rho\) C05 character kernel and the genuine paired-B09 physical
character are different objects and must not be conflated:

- C05's normalized-row obstruction comes from the **first** B09 phase
  \(\lambda\) alone and reduces, after vertex units, to a Paley difference
  kernel in \(\rho=g/j^2\);
- the actual C08/C02 signed carrier uses the single physical quotient
  \[
  \theta=\lambda/\mu .
  \]

Thus a fixed-\(\rho\) common-neighbor theorem cannot simply be inserted into
the genuine \((\xi,\chi)\) average.

The correct local object for the one-port \(S_4\) second-frequency moment is
instead the following.

Fix two live source chords
\[
c_1=(x_1,y_1),\qquad c_2=(x_2,y_2)
\]
and one common target-boundary root \(a\).  Let
\[
d_i(v_i)=(a,v_i)
\]
be the two moving target chords.  Write their genuine physical port labels
\[
L_i(v_i)
=
\bigl(
\zeta_{c_i,a}(v_i),
\theta_{c_i,a}(v_i)
\bigr)
\in
\mathbf F_p\times\mathbf F_p^\times .
\]

For prescribed live relative label
\[
(H,T)\in\mathbf F_p\times\mathbf F_p^\times,
\]
consider
\[
\boxed{
\zeta_{c_2,a}(v_2)-\zeta_{c_1,a}(v_1)=H,
\qquad
\frac{\theta_{c_2,a}(v_2)}
{\theta_{c_1,a}(v_1)}
=T.
}
\tag{1}
\]

Then on the cleaned nonconstant-phase/denominator-safe carrier:

1. if \(c_1\ne c_2\), (1) has \(O_P(1)\) residue solutions
   \((v_1,v_2)\);
2. if \(c_1=c_2\) and \((H,T)\ne(0,1)\), (1) again has \(O_P(1)\)
   solutions;
3. the only positive-dimensional fibre is the genuine diagonal
   \[
   c_1=c_2,\qquad (H,T)=(0,1),\qquad v_1=v_2.
   \tag{2}
   \]

Restoring exact-\(t\) record provenance changes \(O_P(1)\) to
\(M^{o(1)}\).

Thus the one-port second-frequency obstruction has no hidden
two-companion curve family beyond the literal source/target diagonal.

---

## 1. Single-port label curves

For a fixed live source chord \(c=(x,y)\), source gap \(j=x-y\ne0\), and
fixed target boundary \(a\), the integrator label-curve theorem writes
\[
v\longmapsto
\Gamma_{c,a}(v)
=
\bigl(
\zeta_{c,a}(v),
\theta_{c,a}(v)
\bigr).
\tag{3}
\]

On the fully cleaned live chart:

- the voltage coordinate has pole divisor
  \[
  3[\infty]+[a-j]
  \tag{4}
  \]
  unless the explicit pole-cancellation relation holds;
- the quotient phase has degree at most two;
- C02 proves the joint map (3) is birational on every live
  nonconstant-phase branch;
- the pole-cancelled branch is separately classified and has bounded
  source-pair degree.

The current C02/C07 cleanup removes every remaining positive-dimensional
exception from this label-curve description.

---

## 2. A positive-dimensional relative-label fibre forces equality of two
label curves under a label-plane automorphism

Equations (1) say
\[
\Gamma_{c_2,a}(v_2)
=
\mathcal T_{H,T}
\bigl(
\Gamma_{c_1,a}(v_1)
\bigr),
\tag{5}
\]
where
\[
\mathcal T_{H,T}(z,q)
=
(z+H,Tq).
\tag{6}
\]

If (1) has a positive-dimensional component and both single-port maps are
birational, then the two label curves agree after (6):
\[
\Gamma_{c_2,a}
=
\mathcal T_{H,T}(\Gamma_{c_1,a}).
\tag{7}
\]

The integrator pole comparison therefore applies with
\[
a_1=a_2=a.
\]

For the physical orientation the induced normalization automorphism is
affine,
\[
\phi(v)=Av+B,
\]
and, on the retained prime pool \(p\equiv11\pmod{12}\),
\[
A=1.
\tag{8}
\]

The quadratic voltage coefficient gives the exact alignment
\[
3(a_1-a_2)=4(j_1-j_2).
\tag{9}
\]

Since \(a_1=a_2\),
\[
\boxed{j_1=j_2.}
\tag{10}
\]

Thus every positive-dimensional common-boundary two-companion fibre lies
on the equal-source-gap branch.

---

## 3. Equal gaps force identical or reflected sources

C02's completed alignment analysis proves that when
\[
j_1=j_2=j,\qquad a_1=a_2=a,
\]
equality of the voltage label curves forces equality of the source scores:
\[
g_1=g_2.
\tag{11}
\]

Write the source midpoint as
\[
m_i=\frac{x_i+y_i}{2}.
\]
For the depressed cubic,
\[
\frac{g_i}{j}
=
\frac{j^2}{4}+3m_i^2+\kappa.
\]
Therefore
\[
m_2=\pm m_1.
\tag{12}
\]

The \(+\) sign gives
\[
c_2=c_1.
\tag{13}
\]

The \(-\) sign gives the reflected source
\[
c_2=(-y_1,-x_1).
\tag{14}
\]

C02 proves on every live non-pole-cancelled chart that for the reflected
source pair,
\[
\frac{\theta_{c_2,a}(v)}
{\theta_{c_1,a}(v)}
\]
is a nonconstant rational function.  Hence no fixed multiplicative ratio
\(T\) can hold on a positive-dimensional family.

The pole-cancelled reflected cases are already covered by C02's separate
bounded-degree cleanup.

Thus a positive-dimensional component of (1) can remain only when
\[
\boxed{c_1=c_2.}
\tag{15}
\]

---

## 4. Identical source: only the literal identity label survives

Assume now
\[
c_1=c_2=c.
\]

Then the two label curves in (7) are the same curve.

The pole comparison already gives
\[
A=1,
\qquad
B=(a-j)-(a-j)=0.
\]
Thus the induced automorphism of the normalization is
\[
\phi(v)=v.
\tag{16}
\]

The voltage identity becomes
\[
\zeta_{c,a}(v)
=
H+\zeta_{c,a}(v),
\]
so
\[
\boxed{H=0.}
\tag{17}
\]

The quotient-phase identity becomes
\[
\theta_{c,a}(v)
=
T\theta_{c,a}(v).
\]
On the live nonzero-phase chart,
\[
\boxed{T=1.}
\tag{18}
\]

Hence the only positive-dimensional relative-label fibre for an identical
source is the identity transformation
\[
(H,T)=(0,1).
\]

Because the single-port label map is birational on the live chart,
\[
\Gamma_{c,a}(v_1)=\Gamma_{c,a}(v_2)
\]
forces
\[
v_1=v_2
\]
away from the already-paid finite exceptional points.

Therefore the positive-dimensional piece is exactly the literal diagonal
(2).

---

## 5. Absolute bounded fibre off the diagonal

All equations in (1) have fixed bounded degree after live denominators are
cleared.

Sections 2--4 prove that outside the literal diagonal there is no
positive-dimensional common component.

Bézout therefore gives
\[
\boxed{
\#\{(v_1,v_2)\text{ solving (1) off (2)}\}
=O_P(1).
}
\tag{19}
\]

The exact constant is immaterial.

C07's all-boundary one-port theorem and the fixed-\(t\) provenance ledger
then restore original decorated neighbor records at only \(M^{o(1)}\)
cost.

---

## 6. Exact relevance to the one-port \(S_4\) second frequency moment

C08 checkpoint 21 expands
\[
\|X_{\xi,\chi}\|_{S_4}^4
\]
into two center/source states and two graph boundaries \(a,b\).

The missing next object is the second \((\xi,\chi)\)-moment of that trace.
After expansion, one encounters two target companions at the **same graph
boundary** and equality of their relative physical additive/multiplicative
labels.

Equation (19) is exactly the local two-companion theorem for that object:

\[
\boxed{
\text{two source chords}
+
\text{one common target boundary}
+
\text{relative }(\Delta\zeta,\theta\text{-ratio})
\Longrightarrow
M^{o(1)}
\text{ target companion pairs},
}
\tag{20}
\]
apart from the true source/target diagonal.

So the second-frequency problem is no longer a target-companion curve
problem.  Its only remaining local exceptional contribution is the
literal diagonal, which must be charged by the original record
\(\ell^2\)-mass rather than deleted.

---

## 7. Typing correction for the normalized-row route

C05's fixed
\[
\rho=g/j^2
\]
mass theorem remains valid and valuable, but its Paley holonomy belongs to
the first-phase \(\lambda\) kernel.

Equation (20) belongs to the genuine physical quotient phase
\[
\theta=\lambda/\mu.
\]

They must not be identified.

Any future proof combining them must first exhibit an exact operator
factorization in which the two character expressions occur in the same
physical spectral expansion.  Absent that factorization, the safe
same-frequency successor is to use (20) directly in the C08/C02
\((\zeta,\theta)\) second moment.

No global STATUS.md or HANDOFF.md edit is made.
