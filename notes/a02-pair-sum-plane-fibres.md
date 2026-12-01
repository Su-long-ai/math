# A02 — fixed pair-sum plane fibres are divisor-sized off one paid resonance

**Status: PROVED all-integer fibre theorem.**

Work in A07's depressed one-sign coordinates
\[
f(u)=u^3+\kappa u
\]
and on one fixed nonzero level
\[
\tau=f(x)+f(w)-f(y)-f(z)\ne0.
\]

Put the two same-sign pair sums
\[
s=x+w,\qquad r=y+z
\]
and internal differences
\[
u=x-w,\qquad v=y-z.
\]

This note proves that, for fixed \((\tau,s,r)\), the record fibre is
divisor-sized unless one explicit binary norm vanishes.  The union of all
vanishing-norm \((s,r)\) is itself only target-sized.

Thus the genuine two-dimensional freedom of a superlinear bad level lies in
the support of the pair-sum plane \((s,r)\), not in the internal pair
parameters.

## 1. Exact binary norm equation

For a pair with sum \(s\) and difference \(u\),
\[
x=\frac{s+u}{2},
\qquad
w=\frac{s-u}{2}.
\]
Hence
\[
4(f(x)+f(w))
=
s(s^2+3u^2+4\kappa).
\tag{1}
\]

Similarly,
\[
4(f(y)+f(z))
=
r(r^2+3v^2+4\kappa).
\tag{2}
\]

Subtracting gives
\[
\boxed{
3s u^2-3r v^2
=
N_\tau(s,r),
}
\tag{3}
\]
where
\[
\boxed{
N_\tau(s,r)
=
4\tau-s(s^2+4\kappa)+r(r^2+4\kappa).
}
\tag{4}
\]

All quantities have polynomial height in \(M\).

## 2. Nonzero norm: divisor-sized fibre

Assume
\[
N_\tau(s,r)\ne0.
\]

On the one-sign tail,
\[
s>0,\qquad r>0.
\]
Equation (3) is an indefinite binary quadratic norm equation
\[
s u^2-r v^2=N_\tau(s,r)/3
\]
after the harmless integrality check.

The repository's uniform quadratic-norm estimate applies uniformly in the
polynomially bounded coefficients \(s,r\).  Factoring square parts and using
the norm-one unit group costs only a logarithmic factor in the physical box.
Therefore
\[
\boxed{
\#\{(u,v)\in\mathbb Z^2:
\eqref{3},\ |u|,|v|\ll M
\}
\ll_\eta M^\eta.
}
\tag{5}
\]

Each \((u,v)\) fixes the ordered roots
\[
(x,w,y,z)
\]
up to the already encoded parity/integrality conditions.  Thus
\[
\boxed{
\#\{\text{physical records at fixed }(\tau,s,r):
N_\tau(s,r)\ne0\}
\ll_\eta M^\eta.
}
\tag{6}
\]

## 3. Zero norm forces a divisor-sized pair-sum menu

Suppose
\[
N_\tau(s,r)=0.
\]
Then
\[
4\tau
=
s(s^2+4\kappa)-r(r^2+4\kappa).
\]
Factor:
\[
\boxed{
4\tau
=
(s-r)(s^2+sr+r^2+4\kappa).
}
\tag{7}
\]

Since \(\tau\ne0\),
\[
s-r\ne0
\]
and
\[
s-r\mid4\tau.
\tag{8}
\]

For one signed divisor
\[
h=s-r
\]
of \(4\tau\), substitute \(r=s-h\) in (7):
\[
3s^2-3hs+h^2+4\kappa
=
\frac{4\tau}{h}.
\tag{9}
\]
This is a genuine quadratic equation in \(s\).  Hence each \(h\) gives at
most two complex, and therefore at most two integer, values of \(s\).

The ordinary divisor bound gives
\[
\boxed{
\#\{(s,r):N_\tau(s,r)=0\}
\ll_\eta M^\eta.
}
\tag{10}
\]

## 4. Each zero-norm pair-sum fibre costs only \(O(n)\)

At one fixed resonant \((s,r)\), equation (3) becomes
\[
s u^2=r v^2.
\tag{11}
\]

Choose one physical endpoint \(x\in A\).  Since \(s\) is fixed,
\[
w=s-x
\]
is forced, hence \(u=x-w\) is fixed.

Equation (11) then gives at most two values of \(v\), and each \(v\) fixes
\[
y=\frac{r+v}{2},
\qquad
z=\frac{r-v}{2}.
\]

Therefore
\[
\boxed{
\#\{\text{physical records at one resonant }(s,r)\}
\le2n.
}
\tag{12}
\]

Combining with (10),
\[
\boxed{
\#\{\text{records on level }\tau:
N_\tau(s,r)=0\}
\ll_\eta M^\eta n.
}
\tag{13}
\]

So the entire zero-norm sector is already at the desired linear fixed-level
scale.

## 5. Pair-sum support controls every superlinear level

Let
\[
\mathcal P_\tau
=
\{(s,r):
\text{a physical record on level }\tau
\text{ has these pair sums and }N_\tau(s,r)\ne0\}.
\]

From (6) and (13),
\[
\boxed{
m_\tau
\ll_\eta
M^\eta\bigl(n+|\mathcal P_\tau|\bigr).
}
\tag{14}
\]

Consequently, if
\[
m_\tau\ge n^{1+\delta}
\]
at critical height, then after shrinking intermediate epsilon,
\[
\boxed{
|\mathcal P_\tau|
\ge
n^{1+\delta-o(1)}.
}
\tag{15}
\]

The same conclusion applies to the A05 active-row witness family: because
one fixed \((\tau,s,r)\) has only \(M^{o(1)}\) nonresonant completions, a
superlinear number of distinct active rows forces a superlinear number of
distinct nonresonant pair-sum pairs \((s,r)\), up to subpower loss.

## 6. Interface with the genuine first prime

Combine (15) with
\`a02-first-prime-reduced-determinant.md\`.

After target-sized first-prime cleanup, every surviving record also has
\[
p\nmid srab
\]
and its A07 primitive matrix has
\[
p\mid s_0a_0-r_0b_0,
\qquad
p\nmid s_0r_0a_0b_0.
\]

Thus the live superlinear residual may be studied entirely as a large set of
distinct pair-sum points
\[
(s,r)
\]
for which the nonzero norm equation (3) has a physical solution and the
associated primitive completion is rank one modulo the genuine large prime.

This removes the internal pair differences from the incidence count: they
are divisor-sized fibres over the \((s,r)\)-plane.
