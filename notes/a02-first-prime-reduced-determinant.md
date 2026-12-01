# A02 × A07 — the genuine first prime is forced into the reduced determinant

**Status: PROVED target-scale cleanup / structural reduction.**

Combine A07's primitive determinant / derivative-conductor normal form with
the genuine first-prime scale.

After the usual integral depression write
\[
f(u)=u^3+\kappa u
\]
on the one-sign tail, and for one record on fixed nonzero level
\[
\tau=f(x)+f(w)-f(y)-f(z)
\]
put
\[
s=x+w,\qquad
r=y+z,
\]
\[
a=x^2-xw+w^2+\kappa,\qquad
b=y^2-yz+z^2+\kappa.
\]
Then
\[
\boxed{\tau=sa-rb.}
\tag{1}
\]

Let \(p\) be the actual first prime attached to the record, so
\[
p\mid\tau,
\qquad
p=M^{1-o(1)}
\tag{2}
\]
on a fixed-ratio branch.

The result below shows that every superlinear bad level may be trimmed so
that \(p\) divides none of the four physical factors \(s,r,a,b\).  Hence the
entire first-prime divisor is forced into A07's **reduced primitive
determinant**.

## 1. Pair-sum divisibility is target-sized

Consider records with
\[
p\mid s.
\]

All transformed physical roots have size \(O_P(M)\), so
\[
|s|\ll_P M.
\]
There are only
\[
O_P(1+M/p)=M^{o(1)}
\tag{3}
\]
possible integer multiples of \(p\) in this range.

Fix one such exact \(s\).  Choosing \(x\in A\) determines
\[
w=s-x,
\]
so there are at most \(n\) actual outer pairs.

For each outer pair, the exact inner same-sign score is fixed:
\[
f(y)+f(z)=f(x)+f(w)-\tau.
\]
The uniform positive binary cubic two-sum theorem gives only
\[
M^{o(1)}
\]
actual inner pairs.

Therefore
\[
\boxed{
\#\{\text{records on }\tau:p\mid s\}
\ll
M^\eta n(1+M/p).
}
\tag{4}
\]

At the genuine first-prime scale (2),
\[
\boxed{
\#\{p\mid s\}\ll M^\eta n.
}
\tag{5}
\]

The same argument gives
\[
\boxed{
\#\{p\mid r\}\ll M^\eta n.
}
\tag{6}
\]

Thus a superlinear fixed level can discard both pair-sum divisibility
branches.

## 2. After \(p\nmid sr\), one cofactor zero forces both cofactors zero

Assume now
\[
p\nmid sr.
\tag{7}
\]

Reducing (1) modulo \(p\),
\[
sa\equiv rb\pmod p.
\tag{8}
\]

If
\[
p\mid a,
\]
then (7)--(8) force
\[
p\mid b.
\]
Conversely \(p\mid b\) forces \(p\mid a\).

Hence on (7),
\[
\boxed{
p\mid a
\iff
p\mid b.
}
\tag{9}
\]

So there is one remaining zero-product sector:
\[
p\mid a,b.
\]

## 3. The double-cofactor-zero sector is also target-sized

Fix one physical outer endpoint \(x\).  The congruence
\[
a=x^2-xw+w^2+\kappa\equiv0\pmod p
\tag{10}
\]
is a genuine quadratic equation in \(w\) modulo \(p\), with leading
coefficient \(1\).  It therefore has at most two residue solutions.

The first-prime cleanup makes \(f(A)\bmod p\) injective.  In particular the
physical roots themselves are injective modulo \(p\): two roots congruent
modulo \(p\) would have equal \(f\)-values modulo \(p\).

Thus each \(x\) has at most two actual partners \(w\) satisfying (10), and
\[
\#\{(x,w)\in A^2:p\mid a\}\le2n.
\tag{11}
\]

For each such outer pair, the exact inner same-sign score on the fixed level
is again prescribed and has only \(M^{o(1)}\) actual representations.
Therefore
\[
\boxed{
\#\{\text{records on }\tau:p\mid a,b,\ p\nmid sr\}
\ll M^\eta n.
}
\tag{12}
\]

Combining Sections 1--3:
\[
\boxed{
\#\{\text{records with }p\mid srab\}
\ll M^\eta n
}
\tag{13}
\]
at the first-prime scale, after harmless epsilon reassignment.

Hence any level of size
\[
m_\tau\ge n^{1+\delta}
\]
may be trimmed, with a power saving, to
\[
\boxed{
p\nmid s r a b.
}
\tag{14}
\]

## 4. The first prime is forced into the primitive determinant

Use A07's normal form
\[
g=(s,r),\qquad
h=(a,b),
\]
\[
s=gs_0,\quad r=gr_0,\qquad
a=ha_0,\quad b=hb_0,
\]
with
\[
(s_0,r_0)=1,\qquad
(a_0,b_0)=1.
\]

A07 proves
\[
gh\mid\tau
\]
and
\[
\boxed{
s_0a_0-r_0b_0
=
\frac{\tau}{gh}.
}
\tag{15}
\]

On the trimmed branch (14),
\[
p\nmid g h
\tag{16}
\]
because \(g\mid s,r\) and \(h\mid a,b\).

Since \(p\mid\tau\), (15)--(16) give
\[
\boxed{
p\mid s_0a_0-r_0b_0.
}
\tag{17}
\]

Moreover (14) gives
\[
\boxed{
p\nmid s_0r_0a_0b_0.
}
\tag{18}
\]

Thus the primitive matrix
\[
\mathcal M
=
\begin{pmatrix}
s_0&r_0\\
b_0&a_0
\end{pmatrix}
\tag{19}
\]
has

* primitive rows over the integers;
* nonzero determinant over the integers;
* all four entries units modulo the genuine first prime;
* rank exactly one modulo \(p\).

Equivalently,
\[
\boxed{
\det\mathcal M\ne0\text{ in }\mathbb Z,
\qquad
\det\mathcal M\equiv0\pmod p,
\qquad
s_0r_0a_0b_0\not\equiv0\pmod p.
}
\tag{20}
\]

This is a genuinely transverse determinant regime.

## 5. Projective slope form

Because all four entries are units modulo \(p\), there is a unique
\[
\lambda\in\mathbf F_p^\times
\]
such that
\[
\boxed{
s_0\equiv\lambda r_0\pmod p,
\qquad
b_0\equiv\lambda a_0\pmod p.
}
\tag{21}
\]

Since \(s/r=s_0/r_0\) and \(b/a=b_0/a_0\) modulo \(p\),
\[
\boxed{
\frac{s}{r}
\equiv
\frac{b}{a}
\equiv
\lambda
\pmod p.
}
\tag{22}
\]

The first prime no longer lives in a pair-sum factor, a quadratic cofactor,
or an internal derivative-conductor corner.  It is entirely the modulus of
this primitive projective determinant relation.

## 6. Combine with A07 bad-level trimming

A07 already proves that on a bad level, after target-sized deletion,
\[
|s_0|,|r_0|,|a_0|,|b_0|
>
n^{\delta/2}
\tag{23}
\]
and neither internal derivative conductor is almost maximal.

Therefore a hypothetical superlinear first-prime level can be reduced to
primitive matrices satisfying simultaneously:

1. all four primitive entries are polynomially large;
2. all four are \(p\)-units;
3. the integer determinant is a fixed nonzero divisor of \(\tau\);
4. the determinant is divisible by the genuine first prime \(p\);
5. no large derivative-conductor corner carries the mass.

This is substantially narrower than the generic shifted two-sum
intersection.

## 7. Strategic consequence

The remaining superlinear active-row problem should no longer branch on
where the first prime is located among the physical factors.  Those branches
are target-sized.

The live first-prime geometry is the rank-one-mod-\(p\) primitive matrix
\[
\begin{pmatrix}
s_0&r_0\\
b_0&a_0
\end{pmatrix}
\]
with all entries nonzero.

This gives the next arithmetic interface:

> control the number of physical pair matrices with one fixed nonzero
> integer determinant and one large genuine prime dividing that determinant,
> while the entries themselves avoid that prime and arise from the cubic
> pair norm identities.

It is exactly the kind of congruence-restricted determinant problem that
survives both the pure finite-field and pure complex-incidence no-go results.
