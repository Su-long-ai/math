# C01 checkpoint — row colour × canonical cofactor phase = Type-II determinant

**Status: PROVED exact modular bridge on the genuine first-prime fixed-level cell.**  
The scalar eighth remains OPEN.

This note identifies three labels that were previously carried separately in
the A01/A05, B01/C04 and B09 interfaces.

For an original A01 transition at a genuine first prime \(p\mid t\),
\[
\boxed{
\Omega \equiv g\,(a-a^{-1}) \pmod p.
}
\]
Thus the B01 canonical cofactor phase is exactly the A01 Type-II determinant
divided by the restored first-prime row colour.

The statement is for the **original same-row transition**.  It must not be
silently substituted into the nonzero-residue A04/B09 crossed transition,
whose Jacobi phase has the extra \(\delta/g\) correction.

## 1. Fixed-level first-prime notation

Let
\[
P(x)-P(y)=j q,
\qquad
P(z)-P(w)=j' q',
\]
where
\[
j=x-y,\qquad j'=z-w,
\]
and \(q=P[x,y]\), \(q'=P[z,w]\) are the cubic divided differences.

Assume the original A01 transition has exact nonzero level
\[
t=jq-j'q',
\qquad
p\mid t,
\]
and lies on the cleaned p-unit cell
\[
p\nmid jj'qq'.
\]

Its restored score-row colour is
\[
\boxed{
g\equiv jq\equiv j'q'\pmod p.
}
\tag{1}
\]

Let the canonical C04/B01 slope be
\[
\boxed{
a\equiv j(j')^{-1}\pmod p.
}
\tag{2}
\]
Because \(jq\equiv j'q'\), equation (2) also gives
\[
\boxed{
q'\equiv a q\pmod p.
}
\tag{3}
\]

Define A01's Type-II determinant
\[
\boxed{
\Omega=jq'-j'q.
}
\tag{4}
\]

## 2. Exact modular identity

Using (1)--(3),
\[
\begin{aligned}
g(a-a^{-1})
&\equiv
jq\left(\frac{j}{j'}-\frac{j'}j\right)\\
&=
q\left(\frac{j^2}{j'}-j'\right)\\
&\equiv
j(aq)-j'q\\
&\equiv
jq'-j'q.
\end{aligned}
\]
Therefore
\[
\boxed{
\Omega\equiv g\lambda\pmod p,
\qquad
\lambda:=a-a^{-1}.
}
\tag{5}
\]

Since the live A01 generic sector has
\[
p\nmid g\Omega,
\]
we also have
\[
\boxed{
\lambda\ne0,\qquad a\ne\pm1.
}
\tag{6}
\]

The map \(a\mapsto a-a^{-1}\) is at most two-to-one:
\[
a^2-\lambda a-1=0.
\tag{7}
\]

So on the original fixed-level transition the data
\[
(g,\lambda)
\]
determine the determinant residue \(\Omega\bmod p\), while
\[
(g,\Omega\bmod p)
\]
determine at most two canonical slope residues \(a\).

## 3. Equivalence with A05's primitive-conductor row formula

On A05's primitive-conductor subfamily write
\[
t=dT,\qquad
\Omega=dD,\qquad
\gcd(T,D)=1,\qquad p\mid T,\quad p\nmid dD.
\]

Put
\[
h_-=j-j',\qquad h_+=j+j',
\qquad
r=\frac{h_+}{h_-}.
\]
With \(a=j/j'\),
\[
\boxed{
r=\frac{a+1}{a-1}.
}
\tag{8}
\]
A direct calculation gives
\[
r-r^{-1}
=
\frac{4a}{a^2-1}
=
\boxed{\frac4{a-a^{-1}}}.
\tag{9}
\]

A05's proved row formula is
\[
4g\equiv dD(r-r^{-1})\pmod p.
\]
Using (9),
\[
g(a-a^{-1})\equiv dD\equiv\Omega\pmod p,
\]
which is exactly (5).

Thus the primitive-conductor “many-slope” coordinate and the B01
cofactor/Jacobi phase are the same modular variable in two charts.

## 4. Exact interface with B09 — and the required scope restriction

B09's original-pair determinant on a general residue-\(\delta\) conic is
the same
\[
\Omega=jQ(z,w)-j'Q(x,y)
\]
and its Jacobi ratio is defined by
\[
\lambda_{\rm B09}:=\Omega/g.
\]

B09 proves
\[
\boxed{
\lambda_{\rm B09}
=
a(1-\delta/g)-a^{-1}.
}
\tag{10}
\]

For the original A01 fixed-level record,
\[
p\mid t
\quad\Longrightarrow\quad
\delta=0,
\]
so (10) reduces exactly to
\[
\boxed{
\lambda_{\rm B09}=a-a^{-1}=\Omega/g.
}
\tag{11}
\]

However, after the A04 cross switch between two different score rows,
the crossed transition has
\[
\delta=g-h\ne0
\]
on the live off-diagonal.  Its B09 phase is therefore (10), **not**
\(a-a^{-1}\).

Consequently:

> (5) is an exact bridge for each original A01 same-row transition before
> the A04 switch.  It does not identify the crossed B09 phase with the
> original determinant ratio.

This prevents an invalid replacement of B09's affine phase line by a sum of
the two original A01 determinants.

## 5. Orientation audit

The identity is stable under the standard orientation changes.

### Reverse both chord orientations

Then
\[
(j,j',t,\Omega,g)\mapsto(-j,-j',-t,-\Omega,-g),
\]
while \(a\) and \(\lambda\) are unchanged.  Hence both sides of (5) change
sign.

### Exchange the two chords

Then
\[
t\mapsto-t,\qquad
\Omega\mapsto-\Omega,\qquad
a\mapsto a^{-1},\qquad
\lambda\mapsto-\lambda,
\]
while their common row residue \(g\) is unchanged.  Again (5) is preserved.

Thus no hidden role sign is needed once one uses a consistent oriented
record.

## 6. Cycle consequence

Take a physical A05 cycle of original fixed-\((p,t)\) records and orient its
graph chords with traversal signs \(\varepsilon_i\).  Let \(g_i\) be the
corresponding oriented score-row residues.  Exact telescoping of the graph
chord scores gives
\[
\sum_i\varepsilon_i g_i=0\pmod p.
\tag{12}
\]

On the live generic cell \(\lambda_i\ne0\), equation (5) gives
\[
g_i=\Omega_i\lambda_i^{-1}.
\]
Hence every such physical cycle obeys
\[
\boxed{
\sum_i
\varepsilon_i
\frac{\Omega_i}{\lambda_i}
=0
\pmod p.
}
\tag{13}
\]

On a common primitive-conductor family \(\Omega_i=dD_i\), \(p\nmid d\), so
\[
\boxed{
\sum_i
\varepsilon_i
\frac{D_i}{\lambda_i}
=0
\pmod p.
}
\tag{14}
\]

In the special same-phase case \(\lambda_i=\lambda_0\),
\[
\boxed{
\sum_i\varepsilon_i D_i=0\pmod p.
}
\tag{15}
\]

This is a genuine multi-edge relation absent from the A08 fixed-phase
matching controls, which contain no physical cycle.

Equation (14) is only a modular voltage relation; by itself it is not a
counting theorem.

## 7. What the bridge does and does not buy

**It removes one apparent degree of freedom.**
On the original fixed-\((p,t)\) cell, row colour, phase and determinant
residue satisfy one exact multiplicative relation.  They cannot be treated
as three independent labels.

**It explains the A05 light-cone chart.**
The formula
\[
4g=dD(r-r^{-1})
\]
is simply (5) after the Mobius change
\[
r=(a+1)/(a-1).
\]

**It does not prove phase spread.**
Distinct rows \(g\) and distinct exact determinants \(\Omega\) can still have
constant ratio \(\Omega/g\); B09/A08 already supplies fixed-phase linear
matching controls.  Any use of phase spread must exploit cycle-rich or
superlinear reuse, not label cardinality alone.

**It does not collapse the crossed B09 phase.**
The \(\delta/g\) correction in (10) is essential after A04 re-pairing.

## 8. Successor

The maximal-band C01 frontier is now the A05 single-\((p,t)\),
superlinear-many-tiny-rows cell.  On its common primitive-conductor,
fully-rainbow bounded physical cycle, retain the coupled voltage package

\[
\boxed{
\sum_i\varepsilon_i D_i/\lambda_i=0\pmod p
}
\]

together with B01's independent exact low-height line-voltage identity.

The next useful theorem should count/charge **cycle-level** solutions of
these two relations.  Another single-edge fixed-fibre theorem cannot close
the branch.

No global STATUS/HANDOFF file is edited.
