# B09/A02 two-transition placement — the opposite B09 phase is a Hilbert diagonal unitary

**Status: PROVED exact two-transition placement lemma. Scalar eighth remains OPEN.**

This checkpoint closes one of the typing gaps left after the all-target-row
B09 five-fibre theorem.

A full scalar covariance atom contains two opposite crossed B09 transitions.
There is only **one physical multiplicative character**. A naive attempt to
put the opposite B09 character into the coefficient makes that coefficient
look \(\chi\)-dependent and appears to destroy character orthogonality.

That appearance is misleading.

If the opposite physical chord pair is retained as a genuine Hilbert basis,
then its B09 character, graph-gap Fourier phase and exact-carry Fourier phase
are all **diagonal unitary operators on that Hilbert space**. They are
independent of the target chord summed by the forward B09 transform.
Therefore they can be applied after the forward sum and do not change any
norm, for every fixed physical frequency tuple.

Consequences:

- no second Mellin character is needed;
- no opposite-phase menu is frozen;
- no edge label is copied into an auxiliary direct sum;
- the original \(1/(N_gN_h)\) row normalization stays inside the physical
  coefficient;
- on a genuine closed-word carrier, the already-proved \(5/p\) normalized
  graph-gap/shared-character energy bound applies to the **full
  two-transition covariance coefficient**, not merely to one transition.

The remaining obstruction is the weighted extraction of a closed physical
word/cycle carrier. The \(p^{-1}\) graph-gap normalization is still not
available on an arbitrary isolated covariance atom.

## 1. Original covariance atom and the two opposite transitions

Fix one genuine first prime \(p\).

An original scalar covariance atom consists of two same-level record vertices
\[
q=(c,c')\in\mathcal R_g^2,
\qquad
d_{\rm rec}=(d,d')\in\mathcal R_h^2,
\]
with the exact same nonzero record level
\[
D(c)-D(c')
=
D(d)-D(d')
=
t.
\tag{1}
\]

The two opposite crossed B09 transitions are
\[
\boxed{
R_+=(c,d),
\qquad
R_-=(d',c').
}
\tag{2}
\]

Let
\[
\theta_+=\theta(c,d),
\qquad
\theta_-=\theta(d',c')
\tag{3}
\]
be their actual literal B09 quotient phases on the live chart.

Depending on the orientation convention, the physical character factor has
the form
\[
\chi(\theta_+)^{\varepsilon_+}
\chi(\theta_-)^{\varepsilon_-},
\qquad
\varepsilon_\pm\in\{+1,-1\}.
\tag{4}
\]
Nothing below depends on the choice of signs.

## 2. Embed every covariance atom exactly once

Fix the forward source chord \(c\).

Let the auxiliary Hilbert space
\[
\mathcal H_c
\]
have orthonormal basis indexed by the **actual opposite data**
\[
m=(c',d',\text{exact lifts, A02/B03 labels, endpoint provenance, rows},\ldots).
\tag{5}
\]

For each forward target chord \(d\), define a vector
\[
a_{c,d}\in\mathcal H_c
\]
by putting the physical scalar-source coefficient of the atom
\[
(c,c';d,d')
\]
in the coordinate \(m=(c',d',\ldots)\), and zero in coordinates which do not
form a valid atom with \((c,d)\).

This is not a copy map. Every physical covariance atom has one unique tuple
\[
(c,d;m),
\]
so
\[
\boxed{
\sum_{c,d}\|a_{c,d}\|_{\mathcal H_c}^2
=
\sum_{\text{physical covariance atoms}}
|A_{\rm atom}|^2.
}
\tag{6}
\]

Use the existing physical weight typing. A decorated record vertex in row
\(g\) has positive mass
\[
b_q=\frac1{n^2N_g},
\]
and a covariance atom joining rows \(g,h\) has the exact positive measure
\[
\boxed{
d\mu_{\rm atom}
=
b_qb_s
=
\frac1{n^4N_gN_h}.
}
\tag{7}
\]

For the Hilbert energy embedding choose
\[
A_{\rm atom}
=
\sqrt{d\mu_{\rm atom}}\,z_{\rm atom},
\]
where \(z_{\rm atom}\) contains the signed/root coefficient and any remaining
unit phases. Then (6) becomes
\[
\boxed{
\sum_{c,d}\|a_{c,d}\|^2
=
\sum_{\rm atoms}
\frac{|z_{\rm atom}|^2}{n^4N_gN_h}.
}
\tag{8}
\]

Thus the original reciprocal rows and the global root normalization are
retained **exactly once**. No crossed-row population is introduced, and the
factor \(n^{-4}\) must not be inserted again after the spectral estimate.

## 3. The opposite B09 character is a diagonal unitary

For one physical multiplicative character \(\chi\), define on
\(\mathcal H_c\)
\[
\boxed{
(U_{\chi,c}v)(m)
=
\chi(\theta_-(m))^{\varepsilon_-}v(m).
}
\tag{9}
\]

The key typing fact is that
\[
\theta_-=\theta(d',c')
\]
depends only on the Hilbert coordinate \(m\). It does **not** depend on the
forward target \(d\) being summed in \(R_+=(c,d)\).

Therefore
\[
U_{\chi,c}
\]
is a diagonal unitary and
\[
\|U_{\chi,c}v\|=\|v\|.
\tag{10}
\]

For any forward transform,
\[
\begin{aligned}
\sum_d
U_{\chi,c}a_{c,d}\,
\chi(\theta_+(c,d))^{\varepsilon_+}
&=
U_{\chi,c}
\sum_d
a_{c,d}\,
\chi(\theta_+(c,d))^{\varepsilon_+}.
\end{aligned}
\tag{11}
\]

Hence the opposite character does **not** make the coefficients
character-dependent in the sense relevant to the forward orthogonality
calculation: it is one common unitary acting after the sum.

For every fixed \(\chi\),
\[
\boxed{
\left\|
\sum_d
U_{\chi,c}a_{c,d}\chi(\theta_+)^{\varepsilon_+}
\right\|
=
\left\|
\sum_d
a_{c,d}\chi(\theta_+)^{\varepsilon_+}
\right\|.
}
\tag{12}
\]

This is the precise reason one physical character suffices for the
two-transition coefficient.

## 4. Opposite graph-gap phase is the same kind of unitary

On a genuine closed physical graph word, the graph-gap identity supplies
\[
1_{\{\sum_e \sigma_e r_e=0\}}
=
\frac1p
\sum_{\xi\in\mathbf F_p}
e_p\!\left(\xi\sum_e\sigma_e r_e\right).
\tag{13}
\]

Choose \(R_+\) as the forward edge. Its target graph gap
\[
r_+=r(d)
\]
is a function of the forward target chord.

For the opposite transition \(R_-=(d',c')\), the corresponding target gap is
a function of \(c'\), hence of the Hilbert coordinate \(m\). Define
\[
\boxed{
(V_{\xi,c}v)(m)
=
e_p(\xi\,\sigma_-r_-(m))v(m).
}
\tag{14}
\]
Again \(V_{\xi,c}\) is diagonal unitary and independent of the forward target
\(d\).

All other closed-word edges which have already been assigned to the
auxiliary coordinate may be included in the same diagonal unitary, provided
their phases do not use the forward target variable.

Thus
\[
\boxed{
\left\|
\sum_d
V_{\xi,c}a_{c,d}\,
e_p(\xi\sigma_+ r(d))
\right\|
=
\left\|
\sum_d
a_{c,d}\,
e_p(\xi\sigma_+ r(d))
\right\|.
}
\tag{15}
\]

The \(p^{-1}\) normalization in (13) is genuine only on such a closed-word
carrier. No claim is made for an isolated covariance atom.

## 5. Exact-level carry phase also commutes

Write the integer carry of a chord \(c\in\mathcal R_g\) as
\[
D(c)=\bar g+p\,m(c).
\]
The exact-level Fourier projector factors across the two crossed transitions
as already proved in the row-carry/B09 commutation checkpoint.

For fixed carry frequency \(\omega\), the forward factor is a source/target
diagonal gauge in \((c,d)\). The opposite factor depends only on
\((c',d')\), hence it is another diagonal unitary
\[
W_{\omega,c}
\]
on \(\mathcal H_c\).

Therefore the combined opposite operator
\[
\boxed{
\mathcal U_{\chi,\xi,\omega;c}
=
U_{\chi,c}V_{\xi,c}W_{\omega,c}
}
\tag{16}
\]
is unitary for every physical frequency tuple.

Exact scalar level, opposite B09 phase and opposite graph-gap phase may all
be retained simultaneously without coefficient replication.

## 6. Full two-transition graph-gap/shared-character estimate

On the generic B09 chart define the forward transform
\[
F_{\chi,\xi,\omega}(c)
=
\mathcal U_{\chi,\xi,\omega;c}
\sum_d
a_{c,d}\,
\chi(\theta_+(c,d))^{\varepsilon_+}
e_p(\xi\sigma_+r(d))
\cdot
(\text{forward carry gauge}).
\tag{17}
\]

The forward carry gauge is unit modulus and independent of \((\chi,\xi)\),
so it may be absorbed into \(a_{c,d}\) for each fixed \(\omega\).

By (16),
\[
\|F_{\chi,\xi,\omega}(c)\|
\]
is exactly the norm of the one-transition transform from the all-target-row
five-fibre theorem.

For fixed forward source chord \(c\),
\[
(c,r(d),\theta_+(c,d))
\Longrightarrow
\#\{d\}\le5M^{o(1)}.
\tag{18}
\]

Therefore, for every fixed carry frequency \(\omega\),
\[
\boxed{
\sum_{c,\chi,\xi}
\left\|
\frac{F_{\chi,\xi,\omega}(c)}
{p\sqrt{p-1}}
\right\|^2
\le
\frac{5M^{o(1)}}p
\sum_{c,d}\|a_{c,d}\|^2.
}
\tag{19}
\]

Using (8),
\[
\boxed{
\sum_{c,\chi,\xi}
\left\|
\frac{F_{\chi,\xi,\omega}(c)}
{p\sqrt{p-1}}
\right\|^2
\le
\frac{5M^{o(1)}}p
\sum_{\rm atoms}
\frac{|z_{\rm atom}|^2}{n^4N_gN_h}.
}
\tag{20}
\]

Integrating/summing the legitimate carry frequency and using carry Parseval
does not change the right-hand scalar-source measure.

Equation (20) is the desired two-transition placement statement: the
single-transition \(5/p\) gain survives the **actual opposite B09 phase**
and the original reciprocal row weights.

## 7. What this closes

The following former concern is now removed:

> “The second B09 phase makes the Hilbert coefficient depend on the same
> character, so the first transition's character orthogonality is unusable.”

False when the coefficient space is typed by the real opposite physical
chords. The dependence is a common diagonal unitary and can be moved after
the forward sum.

No independent second character, no frozen opposite phase and no bounded
opposite-phase menu are needed.

This also explains why a raw scalar coefficient should not first be
collapsed to a number. Keeping the opposite transition as a Hilbert axis is
strictly stronger and preserves the original row measure.

## 8. What remains open

Equation (20) does **not** make the graph-gap projector available on the
whole scalar residual.

The main C05 audit already proved that an arbitrary endpoint-disjoint
eight-root covariance atom does not carry a zero-voltage or zero-graph-gap
delta by itself.

Thus the remaining bottleneck is exactly:

\[
\boxed{
\text{weighted closed-word/cycle extraction preserving }
1/(N_gN_h).
}
\tag{21}
\]

On a genuine closed carrier, the phase/operator placement is now complete at
the two-transition level:

\[
\text{exact carry Fourier}
\;\to\;
\text{graph-gap Fourier}
\;\to\;
\text{one physical B09 character}
\;\to\;
\text{opposite phases as Hilbert unitaries}.
\]

The only place where a polynomial loss can still enter is the transfer of a
polynomial fraction of the original reciprocal-row weighted bad mass into
such closed carriers.

Any extraction which first replaces the physical weights by unweighted edge
counts, or first squares each outer anchor, returns to the known
fan-load/circularity obstruction.
